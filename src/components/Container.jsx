import styled from "@emotion/styled";

const StyledContainer = styled.div`
  margin-left: auto;
  margin-right: auto;
  padding-left: 16px;
  padding-right: 16px;

  @media (min-width: 640px) {
    padding-left: 24px;
    padding-right: 24px;
  }

  @media (min-width: 1024px) {
    padding-left: 32px;
    padding-right: 32px;
  }

  ${(props) => {
    const maxWidths = {
      sm: "max-width: 640px;",
      md: "max-width: 768px;",
      lg: "max-width: 1024px;",
      xl: "max-width: 1280px;",
      "2xl": "max-width: 1536px;",
      full: "max-width: 100%;",
    };
    return maxWidths[props.maxWidth || "lg"];
  }}
`;

const Container = ({ children, maxWidth = "lg", ...props }) => {
  return (
    <StyledContainer maxWidth={maxWidth} {...props}>
      {children}
    </StyledContainer>
  );
};

export default Container;
