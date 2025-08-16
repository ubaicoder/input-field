import InputField from "../Components/InputField";

export default {
  title: "Components/InputField",
  component: InputField,
  argTypes: {
    type: { control: "text" },
    placeholder: { control: "text" },
    invalid: { control: "boolean" },
    clearable: { control: "boolean" },
  },
};

// Default story
export const Default = {
  args: {
    label: "Email",
    placeholder: "Enter your email",
    helperText: "We'll never share your email",
    value: "",
  },
};

// Password story
export const Password = {
  args: {
    label: "Password",
    type: "password",
    placeholder: "Enter password",
    value: "",
    invalid: true,
    errorMessage: "Password is required",
    clearable: true,
  },
};

// Disabled story
export const Disabled = {
  args: {
    label: "Username",
    placeholder: "Cannot type",
    value: "readonly",
    disabled: true,
  },
};
