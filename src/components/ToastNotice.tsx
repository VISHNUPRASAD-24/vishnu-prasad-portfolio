import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface ToastNoticeProps {
  message: string | null;
  onDismiss: () => void;
}

export function ToastNotice({ message, onDismiss }: ToastNoticeProps) {
  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#111110] text-[#F7F6F3] px-4 py-3 rounded-lg shadow-lg flex items-center justify-between gap-3 text-xs leading-relaxed"
        >
          <span>{message}</span>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="p-1 text-[#C8C4BC] hover:text-[#F7F6F3] transition-colors duration-150 shrink-0 cursor-pointer"
          >
            <X className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
