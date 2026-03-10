import { styled } from "nativewind";
import { TextInput } from "react-native";

const InputStyled = styled(TextInput);

export function TextInputStyled({ placeholder, error, ...props }) {
  const getBorderClass = () => {
    if (error) return "border-red-600";
  };

  const border = getBorderClass(error);
  return (
    <InputStyled
      placeholder={placeholder}
      placeholderTextColor={"#ccc"}
      className={`border border-[#ccc] ${border} text-white p-3 rounded focus:border-blue-500 focus:${border}`}
      {...props}
    />
  );
}
