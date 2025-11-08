import { Link, useNavigate } from "react-router-dom";
import { Button } from "@material-tailwind/react";
import { useDispatch, useSelector } from "react-redux";
import { useFormik } from "formik";
import * as Yup from "yup";
import InputField from "@/widgets/layout/InputField";
import { Login } from "../../redux/slices/auth-slice";
import { Stack } from "@mui/material";

// ✅ Yup validation schema
const SignInSchema = Yup.object().shape({
  email: Yup.string().email("Invalid email").required("Email is required"),
  password: Yup.string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),
});

export function SignIn() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const err = useSelector((state) => state.auth.err);

  // ✅ formik like SignUp
  const formik = useFormik({
    initialValues: {
      email: "",
      password: "",
    },
    validationSchema: SignInSchema,
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const result = await dispatch(Login(values));

        if (result?.payload?.token) {
          navigate("/dashboard/home");
        }
      } catch (error) {
        console.error("Login failed", error);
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
          <button className="w-48 rounded-lg bg-gray-100 py-4 text-xl font-semibold text-[#101A32] shadow-none">
            Login
          </button>
          <Link
            to="/auth/sign-up"
            className="w-48 rounded-lg bg-blue-100 py-4 text-center text-xl font-semibold text-[#101A32] shadow-none"
          >
            Register
          </Link>
        </div>

        <h2 className="mb-6 text-center text-2xl font-bold">Login</h2>

        {err && (
          <div className="mb-4 rounded bg-red-100 p-2 text-center font-semibold text-red-600">
            {err}
          </div>
        )}

        <form
          onSubmit={formik.handleSubmit}
          className="flex h-fit min-h-[15rem] flex-col"
        >
          <Stack
            display={"flex"}
            gap={3.5}
            flex={1}
            direction={"column"}
            sx={{ overflowY: "auto", pr: 1, pt: 0.5 }}
          >
            {/* ✅ Reusable InputField */}
            <InputField
              name="email"
              label="Email"
              type="email"
              formik={formik}
            />
            <InputField
              name="password"
              label="Password"
              type="password"
              formik={formik}
            />
          </Stack>

          <Button
            type="submit"
            fullWidth
            disabled={formik.isSubmitting}
            className="mt-6 w-full rounded-lg bg-[#101A32] py-3 text-lg font-semibold text-white transition hover:bg-blue-900"
          >
            {formik.isSubmitting ? "Logging in..." : "Login"}
          </Button>
        </form>
      </div>
    </div>
  );
}

export default SignIn;
