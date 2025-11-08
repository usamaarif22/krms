import React from "react";
import PropTypes from "prop-types";
import { Select, Option } from "@material-tailwind/react";

const InputDropdownField = ({
  name,
  label,
  formik,
  items,
  className,
  portal = "",
}) => {
  const error = formik.touched[name] && Boolean(formik.errors[name]);
  const errorText = formik.touched[name] && formik.errors[name];

  return (
    <div className="flex w-full flex-col">
      <Select
        label={label}
        name={name}
        value={formik.values[name] || ""}
        onChange={(value) => formik.setFieldValue(name, value)}
        onBlur={() => formik.setFieldTouched(name, true)}
        className={`${className} ${error ? "border-red-500" : ""}`}
        style={{ padding: "22px 14px" }}
        portal={portal}
      >
        {items.map((option) => (
          <Option key={option.value} value={option.value}>
            {option.label}
          </Option>
        ))}
      </Select>

      {/* ✅ Show error text below dropdown */}
      {error && <p className="mt-1 text-sm text-red-500">{errorText}</p>}
    </div>
  );
};

InputDropdownField.propTypes = {
  name: PropTypes.string.isRequired,
  label: PropTypes.string.isRequired,
  formik: PropTypes.object.isRequired,
  items: PropTypes.array.isRequired,
  className: PropTypes.string,
  portal: PropTypes.string,
};

export default InputDropdownField;
