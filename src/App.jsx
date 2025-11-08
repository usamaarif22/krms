import React, { useEffect } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import { Dashboard, Auth } from "./layouts";
import PlayerDetail from "./pages/dashboard/playerDetail";
import "./style.css";
import { useDispatch, useSelector } from "react-redux";
import { setAuthToken } from "./configs/axios-config";
import { LogOut, SetAuthState, RefreshUser } from "./redux/slices/auth-slice";
import DrawsDetail from "./pages/dashboard/drawsDetail";

function App() {
  const { isSignIn, token } = useSelector((store) => store.auth);
  const dispatch = useDispatch();

  useEffect(() => {
    const tokenFromLocalStorage = localStorage.getItem("token");
    if (token || tokenFromLocalStorage) {
      const newToken = token || tokenFromLocalStorage;
      setAuthToken(newToken);

      // Make sure Redux knows user is signed in
      if (!isSignIn) {
        dispatch(SetAuthState({ field: "isSignIn", value: true }));
      }

      // Optionally fetch fresh user details
      dispatch(RefreshUser());
    } else {
      dispatch(LogOut());
    }
  }, []);

  return (
    <Routes>
      {!isSignIn ? (
        <>
          <Route path="/auth/*" element={<Auth />} />
          <Route path="*" element={<Navigate to="/auth/sign-in" replace />} />
        </>
      ) : (
        <>
          <Route path="/dashboard/*" element={<Dashboard />} />
          <Route path="/player/:id" element={<PlayerDetail />} />
          <Route path="/draw/:id" element={<DrawsDetail />} />
          <Route path="*" element={<Navigate to="/dashboard/home" replace />} />
        </>
      )}
    </Routes>
  );
}

export default App;
