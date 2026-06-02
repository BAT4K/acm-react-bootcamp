import './Button.css';

export const Button = ({
  children,
  variant = 'primary',
  isDisabled = false,
  isLoading = false,
  onClick,
  ...props
}) => {
  const isInteractiveDisabled = isDisabled || isLoading;
  const className = [
    'btn',
    `btn-${variant}`,
    isDisabled ? 'btn-disabled' : '',
    isLoading ? 'btn-loading' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const handleClick = (event) => {
    if (isInteractiveDisabled) {
      event.preventDefault();
      return;
    }

    onClick?.(event);
  };

  return (
    <button className={className} disabled={isInteractiveDisabled} onClick={handleClick} {...props}>
      {isLoading ? <span className="btn-spinner" data-testid="spinner" aria-hidden="true" /> : null}
      <span className="btn-label">{children}</span>
    </button>
  );
};
