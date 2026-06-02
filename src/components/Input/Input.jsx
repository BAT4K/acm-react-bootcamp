import './Input.css';
import { useState } from 'react';

export const Input = ({
  placeholder,
  defaultValue,
  onChange,
  error,
  disabled = false,
  leftIcon,
  rightIcon,
  type = 'text',
  ...props
}) => {
  const [internalValue, setInternalValue] = useState(defaultValue ?? '');

  const handleChange = (e) => {
    if (disabled) return;
    setInternalValue(e.target.value);
    onChange?.(e);
  };

  return (
    <div className={`input-wrapper ${disabled ? 'input-wrapper-disabled' : ''}`}>
      {leftIcon ? <span className="input-icon left">{leftIcon}</span> : null}
      <input
        className={`input ${error ? 'input-error' : ''} ${disabled ? 'input-disabled' : ''}`}
        role="textbox"
        type={type}
        placeholder={placeholder}
        value={internalValue}
        onChange={handleChange}
        disabled={disabled}
        aria-invalid={!!error}
        {...props}
      />
      {rightIcon ? <span className="input-icon right">{rightIcon}</span> : null}
      {error ? (
        <div className="input-error-message" role="alert">
          {error}
        </div>
      ) : null}
    </div>
  );
};
