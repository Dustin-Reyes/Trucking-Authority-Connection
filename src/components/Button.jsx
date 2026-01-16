import styled from "@emotion/styled";

const StyledButton = styled.button`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 500;
  border-radius: 8px;
  transition: all 0.2s;
  border: none;
  cursor: pointer;
  font-family: inherit;

  &:focus {
    outline: none;
    box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.3);
  }

  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }

  ${(props) => {
    const sizes = {
      sm: `
        padding: 6px 12px;
        font-size: 14px;
      `,
      md: `
        padding: 8px 16px;
        font-size: 16px;
      `,
      lg: `
        padding: 12px 24px;
        font-size: 18px;
      `,
    };
    return sizes[props.size || "md"];
  }}

  ${(props) => {
    const variants = {
      primary: `
        background-color: #0284c7;
        color: white;
        &:hover:not(:disabled) {
          background-color: #0369a1;
        }
      `,
      secondary: `
        background-color: #e5e7eb;
        color: #111827;
        &:hover:not(:disabled) {
          background-color: #d1d5db;
        }
      `,
      outline: `
        background-color: transparent;
        border: 2px solid #0284c7;
        color: #0284c7;
        &:hover:not(:disabled) {
          background-color: #f0f9ff;
        }
      `,
      ghost: `
        background-color: transparent;
        color: #0284c7;
        &:hover:not(:disabled) {
          background-color: #f0f9ff;
        }
      `,
    };
    return variants[props.variant || "primary"];
  }}
`;

const Button = ({
  children,
  variant = "primary",
  size = "md",
  onClick,
  disabled = false,
  className,
  ...props
}) => {
  return (
    <StyledButton
      variant={variant}
      size={size}
      onClick={onClick}
      disabled={disabled}
      className={className}
      {...props}
    >
      {children}
    </StyledButton>
  );
};

export default Button;
