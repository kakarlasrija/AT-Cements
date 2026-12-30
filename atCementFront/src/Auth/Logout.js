import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { googleLogout } from "@react-oauth/google";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("tokenData")) {
      localStorage.removeItem("tokenData");
      localStorage.removeItem("userData");
      localStorage.removeItem("gmailUserData");
      navigate("/");
      toast.success("Signed out");
      googleLogout();
    } else {
      toast.info("Sign in first to access account actions");
      navigate("/login");
    }
  }, [navigate]);

  return null;
}
