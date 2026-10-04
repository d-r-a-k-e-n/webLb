import './form-error.css';

export default function FormError({ message }) {
  return (
    <p
      className={`form-error${message ? ' form-error--visible' : ''}`}
      role={message ? 'alert' : undefined}
      aria-live="polite"
    >
      {message || '\u00A0'}
    </p>
  );
}
