import { forwardRef } from 'react';
import { formatPhoneMask } from '../../../validation/formSchemas';

const PhoneInput = forwardRef(
  (
    {
      placeholder = '+380 (__) ___-__-__',
      className,
      name,
      value,
      onChange,
      onBlur,
      ...rest
    },
    ref,
  ) => {
    const handleChange = (event) => {
      const formatted = formatPhoneMask(event.target.value);

      onChange({
        ...event,
        target: {
          ...event.target,
          name,
          value: formatted,
        },
      });
    };

    return (
      <input
        {...rest}
        ref={ref}
        type="tel"
        inputMode="numeric"
        autoComplete="tel"
        placeholder={placeholder}
        className={className}
        name={name}
        value={value || ''}
        onChange={handleChange}
        onBlur={onBlur}
        maxLength={19}
      />
    );
  },
);

PhoneInput.displayName = 'PhoneInput';

export default PhoneInput;
