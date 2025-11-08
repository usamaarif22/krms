import { Input } from "@material-tailwind/react";

const InputField = ({
  formik,
  name,
  label,
  disabled = false,
  onChange,
  multiline = false,
  id,
  maxRows = 8,
  type = "text",
  className = "",
  size,
  sideUi,
}) => {
  const error = formik.touched[name] && Boolean(formik.errors[name]);
  const errorText = formik.touched[name] && formik.errors[name];

  return (
    <div className="flex w-full flex-col">
      <Input
        id={id}
        label={label}
        name={name}
        type={type}
        size={size}
        style={{ padding: "22px 14px" }}
        className={`${className} ${error ? "border-red-500" : ""}`}
        disabled={disabled}
        value={formik.values[name] ?? ""}
        onChange={onChange ?? formik.handleChange}
        onBlur={formik.handleBlur}
        spellCheck={true}
      />

      {/* ✅ Show error text manually */}
      {error && <p className="mt-1 text-sm text-red-500">{errorText}</p>}
    </div>
  );
};

export default InputField;
