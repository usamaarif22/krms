import { Link, useNavigate } from "react-router-dom";
import { Button } from "@material-tailwind/react";
import { useDispatch, useSelector } from "react-redux";
import { SignUp as signUpService } from "../../redux/slices/auth-slice";
import { useFormik } from "formik";
import * as Yup from "yup";
import InputField from "@/widgets/layout/InputField";
import InputDropdownField from "@/widgets/layout/InputDropdownField";
import { Stack } from "@mui/material";

// Gender & Role options
const GENDER_OPTIONS = [
  { value: "MALE", label: "Male" },
  { value: "FEMALE", label: "Female" },
  { value: "OTHER", label: "Other" },
];

const ROLE_OPTIONS = [
  { value: "FEDERATION_ADMIN", label: "Federation Admin" },
  { value: "PROVINCE_ADMIN", label: "Province Admin" },
  { value: "DISTRICT_ADMIN", label: "District Admin" },
  { value: "USER", label: "User" },
];

// ✅ Yup validation schema
const SignUpSchema = Yup.object().shape({
  name: Yup.string().required("First name is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  phone: Yup.string().required("Phone number is required"),
  cnic: Yup.string()
    .required("CNIC is required")
    .matches(/^\d{5}-\d{7}-\d{1}$/, "Format: 12345-6789100-0"),
  password: Yup.string()
    .required("Password is required")
    .min(8, "Must be exactly 8 characters")
    .matches(/[A-Za-z]/, "At least one alphabet")
    .matches(/[^A-Za-z0-9]/, "At least one special character"),
  gender: Yup.string().required("Gender is required"),
  role: Yup.string().required("Role is required"),
  address: Yup.string().required("Address is required"),
  terms: Yup.boolean().oneOf([true], "You must accept the terms"),
});

export function SignUp() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const err = useSelector((state) => state.auth.err);

  // ✅ formik like AddTournament
  const formik = useFormik({
    initialValues: {
      name: "",
      email: "",
      phone: "",
      cnic: "",
      password: "",
      gender: "",
      address: "",
      role: "",
      terms: false,
    },
    validationSchema: SignUpSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const result = await dispatch(signUpService({ ...values }));
        console.log(result);

        if (result?.payload?.token) {
          navigate("/dashboard/home");
        }
      } catch (error) {
        console.error("Sign up failed", error);
      } finally {
        setSubmitting(false);
      }
    },
  });

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#101A32]">
      <div className="w-full max-w-md rounded-xl bg-white p-8 shadow-lg">
        {/* Switch Tabs */}
        <div className="mb-8 flex justify-center gap-8">
          <Link
            to="/auth/sign-in"
            className="w-48 rounded-lg bg-gray-100 py-4 text-center text-xl font-semibold text-[#101A32]"
          >
            Login
          </Link>
          <button className="w-48 rounded-lg bg-blue-100 py-4 text-xl font-semibold text-[#101A32]">
            Register
          </button>
        </div>

        <h2 className="mb-6 text-center text-2xl font-bold">Register</h2>

        {err && (
          <div className="mb-4 rounded bg-red-100 p-2 text-center font-semibold text-red-600">
            {err}
          </div>
        )}

        <form
          onSubmit={formik.handleSubmit}
          className="flex h-80 flex-col gap-4"
        >
          {/* ✅ InputField with classes */}
          <Stack
            display={"flex"}
            gap={3.5}
            flex={1}
            direction={"column"}
            sx={{ overflowY: "auto", pr: 1, pt: 0.5 }}
          >
            <InputField name="name" label="Full Name" formik={formik} />
            <InputField
              name="email"
              label="Email"
              type="email"
              formik={formik}
            />
            <InputField name="phone" label="Phone" formik={formik} />
            <InputField
              name="cnic"
              label="CNIC (12345-6789100-0)"
              formik={formik}
            />
            <InputField
              name="password"
              label="Password"
              type="password"
              formik={formik}
            />

            <InputDropdownField
              name="gender"
              label="Select Gender"
              items={GENDER_OPTIONS}
              formik={formik}
            />

            <InputField name="address" label="Club Address" formik={formik} />

            <InputDropdownField
              name="role"
              label="Select Role"
              items={ROLE_OPTIONS}
              formik={formik}
            />

            {/* ✅ Terms checkbox */}
            <div className="mt-2 flex items-center gap-2">
              <input
                type="checkbox"
                name="terms"
                checked={formik.values.terms}
                onChange={(e) =>
                  formik.setFieldValue("terms", e.target.checked)
                }
                className="h-5 w-5"
              />
              <label htmlFor="terms" className="text-base text-gray-700">
                I agree to the Terms and Conditions
              </label>
            </div>
          </Stack>
          <Button
            type="submit"
            fullWidth
            disabled={formik.isSubmitting}
            className="mt-4 w-full rounded-lg bg-[#101A32] py-3 text-lg font-semibold text-white transition hover:bg-blue-900"
          >
            {formik.isSubmitting ? "Signing Up..." : "Sign Up"}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default SignUp;
