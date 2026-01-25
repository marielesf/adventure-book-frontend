import { type ReactNode } from 'react';

interface GameModalProps {
  isOpen: boolean;
  title: string;
  value?: number | string;
  message?: string;
  icon?: ReactNode;
  actionLabel?: string;
  onClose: () => void;
}

export function GameModal({
  isOpen,
  title,
  value,
  message,
  icon,
  actionLabel = 'Continue',
  onClose,
}: GameModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/50"
        onClick={onClose}
      />

      <div className="relative bg-white rounded-xl shadow-xl p-8 w-full max-w-sm text-center">
        <h2 className="flex items-center justify-center gap-2 text-xl font-bold text-stone-800 mb-4">
          {icon}
          {title}
        </h2>

        {message && (
          <p className="text-stone-600 mb-6">
            {message}
          </p>
        )}

        {value !== undefined && (
          <div className="text-5xl font-extrabold text-stone-900 mb-8">
            {value}
          </div>
        )}

        <button
          onClick={onClose}
          className="w-full bg-stone-800 text-white rounded-lg py-2 hover:bg-stone-900 transition"
        >
          {actionLabel}
        </button>
      </div>
    </div>
  );
}
