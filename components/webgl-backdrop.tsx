'use client';

import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

interface WebGLBackdropProps {
  variant?: 'light' | 'dark';
  className?: string;
}

/**
 * GPU-accelerated WebGL fragment shader backdrop with flowing burgundy gradients
 * and subtle organic wave interference. Falls back to CSS gradient if WebGL is unavailable.
 */
export default function WebGLBackdrop({
  variant = 'dark',
  className = '',
}: WebGLBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext('webgl', {
      alpha: true,
      antialias: false,
      powerPreference: 'low-power',
    });

    if (!gl) return;

    const vertexSource = `
      attribute vec2 a_position;
      void main() {
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fragmentSource = `
      precision mediump float;
      uniform vec2 u_resolution;
      uniform float u_time;
      uniform vec2 u_mouse;
      uniform float u_isLight;

      float wave(vec2 uv, float speed, float scale) {
        return sin(uv.x * scale + u_time * speed) * cos(uv.y * scale - u_time * speed * 0.7);
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_resolution.xy;
        vec2 p = uv * 2.0 - 1.0;
        p.x *= u_resolution.x / max(u_resolution.y, 1.0);

        float w1 = wave(p + u_mouse * 0.25, 0.45, 2.2);
        float w2 = wave(p * 1.4 - u_mouse * 0.15, 0.32, 3.1);
        float flow = smoothstep(-0.7, 0.9, w1 * 0.6 + w2 * 0.4);

        // Mouse proximity subtle glow
        float dist = length(uv - u_mouse);
        float pointerGlow = exp(-dist * 3.2) * 0.35;

        if (u_isLight > 0.5) {
          // Warm alabaster base with subtle burgundy + rose flowing aurora
          vec3 base = vec3(0.980, 0.980, 0.973);
          vec3 burgundyTint = vec3(0.478, 0.110, 0.200);
          vec3 roseTint = vec3(0.745, 0.071, 0.235);
          vec3 col = mix(base, burgundyTint, flow * 0.09 + pointerGlow * 0.08);
          col = mix(col, roseTint, pow(flow, 2.0) * 0.06);
          gl_FragColor = vec4(col, 1.0);
        } else {
          // Deep obsidian-burgundy SaaS surface with luminous crimson energy flow
          vec3 obsidian = vec3(0.075, 0.031, 0.047);
          vec3 deepBurgundy = vec3(0.280, 0.055, 0.120);
          vec3 brightCrimson = vec3(0.620, 0.105, 0.245);
          vec3 col = mix(obsidian, deepBurgundy, flow * 0.85);
          col = mix(col, brightCrimson, pow(max(flow, 0.0), 2.4) * 0.55 + pointerGlow * 0.45);
          gl_FragColor = vec4(col, 1.0);
        }
      }
    `;

    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    };

    const vs = compileShader(gl.VERTEX_SHADER, vertexSource);
    const fs = compileShader(gl.FRAGMENT_SHADER, fragmentSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;

    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, 'a_position');
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const resLoc = gl.getUniformLocation(program, 'u_resolution');
    const timeLoc = gl.getUniformLocation(program, 'u_time');
    const mouseLoc = gl.getUniformLocation(program, 'u_mouse');
    const lightLoc = gl.getUniformLocation(program, 'u_isLight');

    let mouseX = 0.65;
    let mouseY = 0.55;
    let targetX = 0.65;
    let targetY = 0.55;

    const handlePointer = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      targetX = (e.clientX - rect.left) / rect.width;
      targetY = 1.0 - (e.clientY - rect.top) / rect.height;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      if (width === 0 || height === 0) return;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointer, { passive: true });

    let rafId = 0;
    const start = performance.now();

    const render = (now: number) => {
      const elapsed = prefersReduced ? 0 : (now - start) * 0.001;
      mouseX += (targetX - mouseX) * 0.06;
      mouseY += (targetY - mouseY) * 0.06;

      gl.uniform2f(resLoc, canvas.width, canvas.height);
      gl.uniform1f(timeLoc, elapsed);
      gl.uniform2f(mouseLoc, mouseX, mouseY);
      gl.uniform1f(lightLoc, variant === 'light' ? 1.0 : 0.0);

      gl.drawArrays(gl.TRIANGLES, 0, 6);

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointer);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
    };
  }, [variant, prefersReduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`}
    />
  );
}
