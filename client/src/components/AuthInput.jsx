
import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

const AuthInput = ({
  label,
  icon: Icon,
  type = "text",
  id,
  disabled = false,
  ...inputProps
}) => {
  const [visible, setVisible] = useState(false);

  const isPassword = type === "password";

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium
          text-secondary mb-2"
      >
        {label}
      </label>

      <div className="relative group">
        {Icon && (
          <Icon
            size={17}
            className="absolute left-3.5 top-1/2
              -translate-y-1/2 text-muted
              group-focus-within:text-primary transition
              pointer-events-none"
          />
        )}

        <input
          {...inputProps}
          id={id}
          type={isPassword && visible ? "text" : type}
          disabled={disabled}
          className={`w-full bg-surface border border-border
            rounded-lg py-3 text-sm text-foreground
            placeholder:text-muted outline-none
            focus:border-primary focus:ring-2
            focus:ring-primary/10 transition
            disabled:opacity-50
            ${Icon ? "pl-11" : "pl-4"}
            ${isPassword ? "pr-11" : "pr-4"}`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setVisible((prev) => !prev)}
            disabled={disabled}
            aria-label={
              visible ? "Hide password" : "Show password"
            }
            aria-pressed={visible}
            className="absolute right-3.5 top-1/2
              -translate-y-1/2 text-muted
              hover:text-foreground transition"
          >
            {visible ? (
              <EyeOff size={17} />
            ) : (
              <Eye size={17} />
            )}
          </button>
        )}
      </div>
    </div>
  );
};

export default AuthInput;
