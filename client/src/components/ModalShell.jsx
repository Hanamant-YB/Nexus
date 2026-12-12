import { motion } from "framer-motion";
import { X } from "lucide-react";

export const fieldClass =
  "w-full min-w-0 bg-background border border-border rounded-lg " +
  "px-3 py-2.5 text-sm text-foreground placeholder:text-muted " +
  "outline-none focus:border-primary focus:ring-2 " +
  "focus:ring-primary/10 transition disabled:opacity-50";

export const primaryButton =
  "inline-flex items-center justify-center gap-2 px-4 py-2.5 " +
  "rounded-lg bg-primary hover:bg-primary-hover text-white " +
  "text-sm font-medium transition disabled:opacity-50 " +
  "disabled:cursor-not-allowed";

export const secondaryButton =
  "inline-flex items-center justify-center gap-2 px-4 py-2.5 " +
  "rounded-lg border border-border text-secondary text-sm " +
  "hover:bg-surface-hover transition disabled:opacity-50";

export const Field = ({ label, htmlFor, children }) => (
  <div className="min-w-0">
    <label
      htmlFor={htmlFor}
      className="block text-sm font-medium text-secondary mb-2"
    >
      {label}
    </label>
    {children}
  </div>
);

const ModalShell = ({
  title,
  subtitle,
  icon: Icon,
  onClose,
  busy = false,
  wide = false,
  children,
  footer,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={() => !busy && onClose()}
      className="fixed inset-0 z-50 flex items-center justify-center
                 bg-black/60 backdrop-blur-sm p-4"
    >
      <motion.section
        role="dialog"
        aria-modal="true"
        aria-label={title}
        initial={{ opacity: 0, scale: 0.96, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 12 }}
        transition={{ duration: 0.2 }}
        onClick={(e) => e.stopPropagation()}
        className={`w-full ${
          wide ? "max-w-2xl" : "max-w-lg"
        } max-h-[90vh] flex flex-col bg-surface border
          border-border rounded-2xl shadow-2xl overflow-hidden`}
      >
        <header className="flex items-start justify-between
                           gap-3 p-6 border-b border-border shrink-0">
          <div className="flex items-center gap-3">
            {Icon && (
              <div className="w-11 h-11 shrink-0 rounded-xl
                              bg-primary/10 flex items-center justify-center">
                <Icon size={22} className="text-primary" />
              </div>
            )}

            <div>
              <h2 className="text-lg font-semibold text-foreground">
                {title}
              </h2>
              {subtitle && (
                <p className="text-xs text-muted mt-1">
                  {subtitle}
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            aria-label="Close modal"
            className="p-2 rounded-lg text-muted hover:text-foreground
                       hover:bg-surface-hover disabled:opacity-50"
          >
            <X size={20} />
          </button>
        </header>

        <div className="flex-1 min-h-0 overflow-y-auto p-6">
          {children}
        </div>

        {footer && (
          <footer className="flex flex-wrap items-center justify-end
                             gap-3 px-6 py-4 border-t border-border shrink-0">
            {footer}
          </footer>
        )}
      </motion.section>
    </motion.div>
  );
};

export default ModalShell;