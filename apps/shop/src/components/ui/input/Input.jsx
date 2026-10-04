import { forwardRef } from 'react';
import './input.css';

const Input = forwardRef(
  (
    {
      placeholder,
      className,
      name,
      type,
      pattern,
      required = false,
      title,
      value,
      onChange,
      onBlur,
      ...rest
    },
    ref,
  ) => {
    return (
      <input
        placeholder={placeholder}
        className={`review-modal__label-input ${className || ''}`}
        name={name}
        type={type}
        pattern={pattern}
        required={required}
        title={title}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        ref={ref}
        {...rest}
      />
    );
  },
);

Input.displayName = 'Input';

export default Input;
