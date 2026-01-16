const Card = ({
  children,
  title,
  subtitle,
  footer,
  className = "",
  padding = "default",
  ...props
}) => {
  const paddingStyles = {
    none: "",
    sm: "p-4",
    default: "p-6",
    lg: "p-8",
  };

  return (
    <div
      className={`bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 ${className}`}
      {...props}
    >
      {(title || subtitle) && (
        <div className={`border-b border-gray-200 ${paddingStyles[padding]}`}>
          {title && (
            <h3 className="text-xl font-semibold text-gray-900">{title}</h3>
          )}
          {subtitle && <p className="text-sm text-gray-600 mt-1">{subtitle}</p>}
        </div>
      )}

      <div className={paddingStyles[padding]}>{children}</div>

      {footer && (
        <div
          className={`border-t border-gray-200 ${paddingStyles[padding]} bg-gray-50 rounded-b-lg`}
        >
          {footer}
        </div>
      )}
    </div>
  );
};

export default Card;
