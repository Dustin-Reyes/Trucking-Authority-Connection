import styled from "@emotion/styled";

const StyledBadge = styled.span`
  display: inline-flex;
  align-items: center;
  font-weight: 500;
  border-radius: 9999px;

  ${(props) => {
    const sizes = {
      sm: `
        padding: 2px 8px;
        font-size: 12px;
      `,
      md: `
        padding: 4px 10px;
        font-size: 14px;
      `,
      lg: `
        padding: 6px 12px;
        font-size: 16px;
      `,
    };
    return sizes[props.size || "md"];
  }}

  ${(props) => {
    const variants = {
      default: `
        background-color: #f3f4f6;
        color: #1f2937;
      `,
      primary: `
        background-color: #dbeafe;
        color: #1e40af;
      `,
      success: `
        background-color: #d1fae5;
        color: #065f46;
      `,
      warning: `
        background-color: #fef3c7;
        color: #92400e;
      `,
      danger: `
        background-color: #fee2e2;
        color: #991b1b;
      `,
      info: `
        background-color: #dbeafe;
        color: #1e40af;
      `,
    };
    return variants[props.variant || "default"];
  }}
`;

const Badge = ({ children, variant = "default", size = "md", ...props }) => {
  return (
    <StyledBadge variant={variant} size={size} {...props}>
      {children}
    </StyledBadge>
  );
};

export default Badge;
