'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useRef, useEffect } from 'react';
import { CaretDown, Check } from '@phosphor-icons/react';
import { EDITORIAL_EASE } from '@/components/editorial-reveal';

interface AnimatedSelectProps {
  options: { value: string; label: string }[];
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  className?: string;
}

export default function AnimatedSelect({
  options,
  value,
  onChange,
  placeholder = 'Sélectionner',
  className = '',
}: AnimatedSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedLabel = options.find((opt) => opt.value === value)?.label || placeholder;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 text-left bg-[#FAFAF8] border border-[#111113]/[0.12] rounded-[12px] text-[15px] text-[#111113] focus:outline-none focus:ring-2 focus:ring-[#7A1C33]/30 focus:border-[#7A1C33] transition-colors duration-200 flex items-center justify-between cursor-pointer"
      >
        <span className={value ? 'text-[#111113]' : 'text-[#525258]'}>
          {selectedLabel}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
        >
          <CaretDown className="w-4 h-4 text-[#525258]" weight="bold" />
        </motion.div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
            className="absolute top-full left-0 right-0 mt-2 z-50 bg-white border border-[#111113]/[0.12] rounded-[14px] shadow-[0_12px_32px_-8px_rgba(17,17,19,0.12)] overflow-hidden"
          >
            {options.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => {
                  onChange(option.value);
                  setIsOpen(false);
                }}
                className={`w-full px-4 py-3 text-left text-[15px] transition-colors duration-150 flex items-center justify-between cursor-pointer ${
                  value === option.value
                    ? 'bg-[#7A1C33]/[0.06] text-[#7A1C33] font-medium'
                    : 'text-[#111113] hover:bg-[#FAFAF8]'
                }`}
              >
                <span>{option.label}</span>
                {value === option.value && (
                  <Check className="w-4 h-4 text-[#7A1C33]" weight="bold" />
                )}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
