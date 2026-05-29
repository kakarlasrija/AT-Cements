import * as React from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import Home from "../Components/Home";

import Avatar from "@mui/material/Avatar";
import CssBaseline from "@mui/material/CssBaseline";
// import FormControlLabel from "@mui/material/FormControlLabel";
// import Checkbox from "@mui/material/Checkbox";
import jwtDecode from "jwt-decode";
import Link from "@mui/material/Link";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Typography from "@mui/material/Typography";

import { GoogleLogin } from "@react-oauth/google";

import { useEffect } from "react";

import { doLogin } from "./auth";
import { loginUser } from "../Services/user-service";
import { toast } from "react-toastify";

import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

export default function FormDialog() {
  const navigate = useNavigate();
  const [open, setOpen] = React.useState(true);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    loginUser(data)
      .then((jwtTokenData) => {
        console.log(jwtTokenData);

        //save the data to Local Storage

        doLogin(jwtTokenData, () => {
          console.log("Login detail is saved to LocalStorage");
        });

        toast.success("User has Logined Successfully", {
          position: "bottom-center",
          theme: "light",
        });

        navigate("../Home");
      })
      .catch((error) => {
        console.log(error);
        console.log("error log");
        if (error.response.status === 401 || error.response.status === 404) {
          toast.error(error.response.data.message, {
            position: "bottom-center",
            theme: "light",
          });
        } else {
          toast.error("Something went Wrong", {
            position: "bottom-center",
            theme: "light",
          });
        }
      });
  };

  useEffect(() => {
    setOpen(true);
  }, [setOpen]);

  const handleClose = () => {
    setOpen(false);
    navigate("../Home");
    window.location.reload();
  };

  const responseMessage = (response) => {
    let gmailUserObj = jwtDecode(response.credential);
    localStorage.setItem("tokenData", response.credential);
    let gmailUser = JSON.stringify(gmailUserObj);
    localStorage.setItem("gmailUserData", gmailUser);
    toast.success("User has Logined Successfully through Gmail", {
      position: "bottom-center",
      theme: "light",
    });
    navigate("../Home");
  };
  const errorMessage = (error) => {
    console.log(error);
  };

  return (
    <>
      <Home />
      <div>
        <Dialog open={open} onClose={handleClose}>
          <Grid container component="main" sx={{ height: "75%", width: "70%" }}>
            <CssBaseline />
            <Grid
              item
              xs={false}
              sm={4}
              md={7}
              sx={{
                backgroundImage:
                  "url(https://images.unsplash.com/photo-1526336179256-1347bdb255ee?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=388&q=80)",
                backgroundRepeat: "no-repeat",
                backgroundColor: (t) =>
                  t.palette.mode === "light"
                    ? t.palette.grey[50]
                    : t.palette.grey[900],
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />
            <Grid
              item
              xs={12}
              sm={8}
              md={5}
              component={Paper}
              elevation={9}
              square
            >
              <Box
                sx={{
                  my: 5,
                  mx: 4,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                }}
              >
                <Avatar sx={{ m: 1, bgcolor: "" }}>
                  <LockOutlinedIcon />
                </Avatar>
                <Typography component="h1" variant="h5">
                  Sign in
                </Typography>
                <Box
                  component="form"
                  noValidate
                  onSubmit={handleSubmit(onSubmit)}
                  sx={{ mt: 1 }}
                >
                  <TextField
                    display="flex"
                    margin="normal"
                    required
                    fullWidth
                    id="username"
                    label="Username"
                    name="username"
                    autoComplete="username"
                    autoFocus
                    color="secondary"
                    {...register("username", {
                      required: "Username is mandatory",
                    })}
                    error={Boolean(errors.username)}
                    helperText={errors.username?.message}
                  />
                  <TextField
                    margin="normal"
                    required
                    fullWidth
                    name="password"
                    label="Password"
                    type="password"
                    id="password"
                    autoComplete="current-password"
                    color="secondary"
                    {...register("password", {
                      required: "Password is mandatory",
                    })}
                    error={Boolean(errors.password)}
                    helperText={errors.password?.message}
                  />
                  {/* <FormControlLabel
                    control={<Checkbox value="remember" color="secondary" />}
                    label="Remember me"
                  /> */}
                  <Button
                    type="submit"
                    fullWidth
                    variant="contained"
                    color="secondary"
                    sx={{ mt: 3, mb: 2 }}
                  >
                    Sign In
                  </Button>

                  <GoogleLogin
                    onSuccess={responseMessage}
                    onError={errorMessage}
                    shape="circle"
                    theme="filled_blue"
                  />
                  <Grid container>
                    <Grid item>
                      <Link href="SignUp" variant="body2" color="secondary">
                        {"Don't have an account? Sign Up"}
                      </Link>
                    </Grid>
                  </Grid>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Dialog>
      </div>
    </>
  );
}
