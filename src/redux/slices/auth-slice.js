import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { axiosBaseUrl, setAuthToken } from "../../configs/axios-config";
import toast from "react-hot-toast";

const axios = axiosBaseUrl();

// ============================ Thunks ============================ //
export const Login = createAsyncThunk("auth/signIn", async (user, thunkAPI) => {
  try {
    const { data } = await axios.post("/auth/sign-in", user);
    return data;
  } catch (err) {
    if (err.response?.data) {
      return thunkAPI.rejectWithValue({
        err: err.response.data,
        status: err.response.status,
      });
    }
    return thunkAPI.rejectWithValue({
      err: { error: "Network Error" },
    });
  }
});

export const SignUp = createAsyncThunk(
  "auth/signUp",
  async (user, thunkAPI) => {
    try {
      const { data } = await axios.post("/auth/sign-up", user);
      return data;
    } catch (err) {
      if (err.response?.data) {
        return thunkAPI.rejectWithValue({
          err: err.response.data,
          status: err.response.status,
        });
      }
      return thunkAPI.rejectWithValue({
        err: { error: "Network Error" },
      });
    }
  }
);

export const VerifyEmail = createAsyncThunk(
  "auth/verifyEmail",
  async (_, thunkAPI) => {
    try {
      const { data } = await axios.get("/auth/verify-email");
      return data;
    } catch (err) {
      if (err.response?.data) {
        return thunkAPI.rejectWithValue({
          err: err.response.data,
          status: err.response.status,
        });
      }
      return thunkAPI.rejectWithValue({
        err: { error: "Network Error" },
      });
    }
  }
);

export const SendEmail = createAsyncThunk(
  "auth/sendEmail",
  async (user, thunkAPI) => {
    try {
      const { data } = await axios.post("/auth/resend-email", user);
      return data;
    } catch (err) {
      if (err.response?.data) {
        return thunkAPI.rejectWithValue({
          err: err.response.data,
          status: err.response.status,
        });
      }
      return thunkAPI.rejectWithValue({
        err: { error: "Network Error" },
      });
    }
  }
);

export const ResetPassword = createAsyncThunk(
  "auth/resetPassword",
  async (user, thunkAPI) => {
    try {
      const { data } = await axios.post("/auth/reset-password", user);
      return data;
    } catch (err) {
      if (err.response?.data) {
        return thunkAPI.rejectWithValue({
          err: err.response.data,
          status: err.response.status,
        });
      }
      return thunkAPI.rejectWithValue({
        err: { error: "Network Error" },
      });
    }
  }
);

export const RefreshUser = createAsyncThunk(
  "user/getRefreshUser",
  async (_, thunkAPI) => {
    try {
      const { data } = await axios.get("/users/");
      return data;
    } catch (err) {
      if (err.response?.data) {
        return thunkAPI.rejectWithValue({
          err: err.response.data,
          status: err.response.status,
        });
      }
      return thunkAPI.rejectWithValue({
        err: { error: "Network Error" },
      });
    }
  }
);

// ============================ Slice ============================ //
const auth = createSlice({
  name: "auth",
  initialState: {
    name: "",
    email: "",
    message: "",
    err: "",
    token: "",
    userId: "",
    success: false,
    loading: false,
    role: "",
    user: null,
    isSignIn: false,
    manifestTab: 0,
  },
  reducers: {
    SetAuthState(state, { payload: { field, value } }) {
      state[field] = value;
    },
    LogOut: () => {
      localStorage.removeItem("token");
      setAuthToken();
      return {
        name: "",
        email: "",
        message: "",
        err: "",
        token: "",
        userId: "",
        success: false,
        loading: false,
        role: "",
        user: null,
        isSignIn: false,
        manifestTab: 0,
      };
    },
  },
  extraReducers: (builder) => {
    // Login
    builder.addCase(Login.pending, (state) => {
      state.loading = true;
      state.isSignIn = false;
    });
    builder.addCase(Login.fulfilled, (state, action) => {
      const { token, user, message } = action.payload;
      const extractToken = token.token || token; // Handle both object and string token
      state.token = extractToken;
      state.role = user?.role || "";
      state.user = user;
      state.message = message || "Login Successful";
      state.success = true;
      state.loading = false;
      state.isSignIn = true;
      setAuthToken(extractToken);
      localStorage.setItem("token", extractToken);
      toast.success(state.message);
    });
    builder.addCase(Login.rejected, (state, action) => {
      state.err = action.payload?.err?.error || "Login Failed";
      state.loading = false;
      state.isSignIn = false;
      state.success = false;
      localStorage.removeItem("token");
      state.token = "";
      setAuthToken();
      toast.error(state.err);
    });

    // SignUp
    builder.addCase(SignUp.pending, (state) => {
      state.loading = true;
      state.success = false;
      state.err = "";
    });
    builder.addCase(SignUp.fulfilled, (state, action) => {
      const { token, user, message } = action.payload;
      const extractToken = token.token || token; // Handle both object and string token
      state.role = user?.role || "";
      state.token = extractToken;
      state.user = user;
      state.message = message || "SignUp Successful";
      state.success = true;
      state.loading = false;
      state.isSignIn = true;
      setAuthToken(extractToken);
      localStorage.setItem("token", extractToken);
      toast.success(state.message);
    });
    builder.addCase(SignUp.rejected, (state, action) => {
      state.err = action.payload?.err?.error || "SignUp Failed";
      state.loading = false;
      state.success = false;
      state.isSignIn = false;
      localStorage.removeItem("token");
      state.token = "";
      setAuthToken();
      toast.error(state.err);
    });

    // Verify Email
    builder.addCase(VerifyEmail.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(VerifyEmail.fulfilled, (state, action) => {
      state.success = true;
      state.loading = false;
      state.message = action.payload.message;
    });
    builder.addCase(VerifyEmail.rejected, (state, action) => {
      state.success = false;
      state.loading = false;
      state.err = action.payload?.err?.error;
    });

    // Send Email
    builder.addCase(SendEmail.pending, (state) => {
      state.success = false;
      state.loading = true;
    });
    builder.addCase(SendEmail.fulfilled, (state, action) => {
      state.message = action.payload.message;
      state.success = true;
      state.loading = false;
    });
    builder.addCase(SendEmail.rejected, (state, action) => {
      state.err = action.payload?.err?.error;
      state.success = false;
      state.loading = false;
    });

    // Reset Password
    builder.addCase(ResetPassword.pending, (state) => {
      state.success = false;
      state.loading = true;
    });
    builder.addCase(ResetPassword.fulfilled, (state, action) => {
      state.message = action.payload.message;
      state.loading = false;
      state.success = true;
    });
    builder.addCase(ResetPassword.rejected, (state, action) => {
      state.err = action.payload?.err?.error;
      state.success = false;
      state.loading = false;
    });

    // Refresh User
    builder.addCase(RefreshUser.pending, (state) => {
      state.loading = true;
    });
    builder.addCase(RefreshUser.fulfilled, (state, action) => {
      state.message = action.payload.message;
      state.loading = false;
      state.role = action.payload?.user?.role || "";
      state.user = action.payload?.user || null;
    });
    builder.addCase(RefreshUser.rejected, (state, action) => {
      state.err = action.payload?.err?.error;
      state.loading = false;
    });
  },
});

const { reducer, actions } = auth;

export const { SetAuthState, LogOut } = actions;

export default reducer;
