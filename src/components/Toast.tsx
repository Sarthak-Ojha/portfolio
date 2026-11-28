import { useEffect, useState } from 'react';
import { CheckCircle, AlertCircle, Loader2, X } from 'lucide-react';

type ToastType = 'success' | 'error' | 'loading';

interface ToastProps {
  type: ToastType;
  message: string;
  onClose: () => void;
  duration?: number;
}

const Toast = ({ type, message, onClose, duration = 5000 }: ToastProps) => {
  const [isExiting, setIsExiting] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsExiting(true);
      setTimeout(() => onClose(), 300);
    }, duration);
    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const icons = {
    success: <CheckCircle className="w-5 h-5 text-green-500" />,
    error: <AlertCircle className="w-5 h-5 text-red-500" />,
    loading: <Loader2 className="w-5 h-5 animate-spin text-[#0a0a0a] dark:text-[#fafafa]" />,
  };

  const bgColors = {
    success: 'bg-green-50 dark:bg-green-950/30 border-green-500/20',
    error: 'bg-red-50 dark:bg-red-950/30 border-red-500/20',
    loading: 'bg-[#fafafa] dark:bg-[#1a1a1a] border-[#e5e5e5] dark:border-[#333333]',
  };

  const textColors = {
    success: 'text-green-600 dark:text-green-400',
    error: 'text-red-600 dark:text-red-400',
    loading: 'text-[#0a0a0a] dark:text-[#fafafa]',
  };

  return (
    <div
      className={`fixed bottom-6 right-6 z-[100] flex items-center gap-3 px-5 py-4 rounded-xl border shadow-xl animate-in slide-in-from-bottom-2 duration-300 ${
        isExiting ? 'animate-out fade-out slide-out-to-right-2 duration-200' : ''
      } ${bgColors[type]}`}
      role="alert"
      aria-live={type === 'loading' ? 'polite' : 'assertive'}
    >
      {icons[type]}
      <p className={`font-medium ${textColors[type]}`} style={{ fontFamily: "'Inter', sans-serif" }}>
        {message}
      </p>
      <button
        onClick={() => {
          setIsExiting(true);
          setTimeout(() => onClose(), 300);
        }}
        className="ml-2 p-1 rounded-lg hover:bg-black/10 dark:hover:bg-white/10 transition-colors"
        aria-label="Dismiss notification"
      >
        <X className="w-4 h-4 opacity-60 hover:opacity-100" />
      </button>
    </div>
  );
};

interface ToastContainerProps {
  toasts: Array<{ id: number; type: ToastType; message: string }>;
  onDismiss: (id: number) => void;
}

export const ToastContainer = ({ toasts, onDismiss }: ToastContainerProps) => {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
      {toasts.map((toast) => (
        <div className="pointer-events-auto" key={toast.id}>
          <Toast
            type={toast.type}
            message={toast.message}
            onClose={() => onDismiss(toast.id)}
            duration={toast.type === 'loading' ? 0 : 5000}
          />
        </div>
      ))}
    </div>
  );
};

export default Toast;