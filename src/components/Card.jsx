import styled from "@emotion/styled";

const CardContainer = styled.div`
  background-color: white;
  border-radius: 8px;
  box-shadow: 0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06);
  transition: box-shadow 0.2s;

  &:hover {
    box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1),
      0 4px 6px -2px rgba(0, 0, 0, 0.05);
  }
`;

const CardHeader = styled.div`
  border-bottom: 1px solid #e5e7eb;
  ${(props) => {
    const paddings = {
      none: "padding: 0;",
      sm: "padding: 16px;",
      default: "padding: 24px;",
      lg: "padding: 32px;",
    };
    return paddings[props.padding || "default"];
  }}
`;

const CardTitle = styled.h3`
  font-size: 20px;
  font-weight: 600;
  color: #111827;
  margin: 0;
`;

const CardSubtitle = styled.p`
  font-size: 14px;
  color: #6b7280;
  margin: 4px 0 0 0;
`;

const CardBody = styled.div`
  ${(props) => {
    const paddings = {
      none: "padding: 0;",
      sm: "padding: 16px;",
      default: "padding: 24px;",
      lg: "padding: 32px;",
    };
    return paddings[props.padding || "default"];
  }}
`;

const CardFooter = styled.div`
  border-top: 1px solid #e5e7eb;
  background-color: #f9fafb;
  border-bottom-left-radius: 8px;
  border-bottom-right-radius: 8px;
  ${(props) => {
    const paddings = {
      none: "padding: 0;",
      sm: "padding: 16px;",
      default: "padding: 24px;",
      lg: "padding: 32px;",
    };
    return paddings[props.padding || "default"];
  }}
`;

const Card = ({
  children,
  title,
  subtitle,
  footer,
  padding = "default",
  className = "",
  ...props
}) => {
  return (
    <CardContainer className={className} {...props}>
      {(title || subtitle) && (
        <CardHeader padding={padding}>
          {title && <CardTitle>{title}</CardTitle>}
          {subtitle && <CardSubtitle>{subtitle}</CardSubtitle>}
        </CardHeader>
      )}

      <CardBody padding={padding}>{children}</CardBody>

      {footer && <CardFooter padding={padding}>{footer}</CardFooter>}
    </CardContainer>
  );
};

export default Card;
