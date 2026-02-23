import { useState, useEffect, useCallback, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Settings, X } from 'lucide-react';
import { LevelSelector } from './LevelSelector';
import type { DesperationLevel } from '@/data/phrases';

interface SettingsButtonProps {
  currentLevel: DesperationLevel;
  onLevelChange: (level: DesperationLevel) => void;
}

export function SettingsButton({
  currentLevel,
  onLevelChange,
}: SettingsButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const toggle = useCallback(() => {
    setIsOpen((prev) => !prev);
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        close();
        buttonRef.current?.focus();
      }
    }

    function handleClickOutside(event: MouseEvent) {
      if (
        panelRef.current &&
        !panelRef.current.contains(event.target as Node) &&
        buttonRef.current &&
        !buttonRef.current.contains(event.target as Node)
      ) {
        close();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, close]);

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <button
        ref={buttonRef}
        onClick={toggle}
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        aria-label="Configurações"
        className="flex h-12 w-12 items-center justify-center rounded-full bg-gray-800 text-gray-400 shadow-lg transition-all hover:bg-gray-700 hover:text-white"
      >
        {isOpen ? <X size={20} /> : <Settings size={20} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            ref={panelRef}
            initial={{ opacity: 0, y: 8, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute bottom-16 left-0 w-72 rounded-xl border border-gray-700 bg-gray-900/95 p-4 shadow-xl backdrop-blur-md"
          >
            <p className="mb-3 text-sm font-medium text-gray-300">
              Tom de desespero
            </p>
            <LevelSelector
              currentLevel={currentLevel}
              onChange={onLevelChange}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
