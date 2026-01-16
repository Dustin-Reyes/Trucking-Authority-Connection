import styled from "@emotion/styled";

const InputWrapper = styled.div`
  width: 100%;
`;

const Label = styled.label`
  display: block;
  font-size: 14px;
  font-weight: 500;
  color: #374151;
  margin-bottom: 4px;
`;

const StyledInput = styled.input`
  width: 100%;
  padding: 8px 16px;
  border: 1px solid ${(props) => (props.hasError ? "#ef4444" : "#d1d5db")};
  border-radius: 8px;
  font-size: 16px;
  font-family: inherit;
  transition: all 0.2s;

  &:focus {
    outline: none;
    border-color: transparent;
    box-shadow: 0 0 0 3px rgba(14, 165, 233, 0.3);
  }

  &::placeholder {
    color: #9ca3af;
  }
`;

const ErrorText = styled.p`
  margin-top: 4px;
  font-size: 14px;
  color: #ef4444;
`;

const HelperText = styled.p`
  margin-top: 4px;
  font-size: 14px;
  color: #6b7280;
`;

const Input = ({
  label,
  error,
  helperText,
  type = "text",
  placeholder,
  value,
  onChange,
  className = "",
  ...props
}) => {
  return (
    <InputWrapper>
      {label && <Label>{label}</Label>}

      <StyledInput
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        hasError={!!error}
        className={className}
        {...props}
      />

      {error && <ErrorText>{error}</ErrorText>}
      {helperText && !error && <HelperText>{helperText}</HelperText>}
    </InputWrapper>
  );
};

export default Input;
