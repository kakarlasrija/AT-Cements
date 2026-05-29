import React from "react";

import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { googleLogout } from "@react-oauth/google";

export default function Logout() {
  const navigate = useNavigate();

  useEffect(() => {
    if (localStorage.getItem("tokenData")) {
      localStorage.removeItem("tokenData");
      localStorage.removeItem("userData");
      localStorage.removeItem("gmailUserData");
      navigate("../Home");
      toast.success("Succesfully Logout !", {
        position: "bottom-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
      googleLogout();
    } else {
      toast.info("Please Login First !", {
        position: "bottom-center",
        autoClose: 5000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "light",
      });
      navigate("../login");
    }
  }, [navigate]);

  return <></>;
}
