import * as React from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Dialog from "@mui/material/Dialog";
import Container from "@mui/material/Container";
import Home from "../Components/Home";

import Avatar from "@mui/material/Avatar";
import CssBaseline from "@mui/material/CssBaseline";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Link from "@mui/material/Link";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import Typography from "@mui/material/Typography";

import { signUp } from "../Services/user-service";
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
    // let userDataList=[{"role":"['user']",data}];

    data["role"] = ["user"];

    console.log(data);
    // const userData = Object({data});
    signUp(data)
      .then((resp) => {
        console.log(resp);
        console.log("success ");
        toast.success("User has Registered Successfully", {
          position: "bottom-center",
          autoClose: 5000,
          hideProgressBar: false,
          pauseOnHover: true,
          draggable: true,
        });
        navigate("../login");
      })
      .catch((error) => {
        console.log(error);
        console.log("error log");
        toast.error("Please fill the Correct Details", {
          position: "bottom-center",
          autoClose: 5000,
          hideProgressBar: false,
          pauseOnHover: true,
          draggable: true,
        });
      });
  };

  const handleClose = () => {
    setOpen(false);
    navigate("../Home");
  };

  return (
    <>
      <Home />
      <div>
        <Dialog open={open} onClose={handleClose}>
          <Container component="main" maxWidth="xs">
            <CssBaseline />
            <Box
              sx={{
                marginTop: 3,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
              }}
            >
              <Avatar sx={{ m: 1, bgcolor: "" }}>
                <LockOutlinedIcon />
              </Avatar>
              <Typography component="h1" variant="h5">
                Sign up
              </Typography>
              <Box
                component="form"
                noValidate
                onSubmit={handleSubmit(onSubmit)}
                sx={{ mt: 3 }}
              >
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      name="username"
                      fullWidth
                      id="username"
                      label="Username"
                      color="secondary"
                      {...register("username", {
                        required: "Username should be min 6 and max 20 chars",
                        minLength: 6,
                        maxLength: 20,
                      })}
                      error={Boolean(errors.username)}
                      helperText={errors.username?.message}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      type="number"
                      id="mobile"
                      label="Mobile"
                      name="mobile"
                      color="secondary"
                      {...register("mobile", {
                        required: "10 Digit number required",
                        pattern: /^\d{10}$/,
                      })}
                      error={Boolean(errors.mobile)}
                      helperText={errors.mobile?.message}
                    />
                    {/* <input type="array" id="role" name="role" value="user" style={{display:"none" }} {...register("role")}/> */}
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      id="email"
                      label="Email Address"
                      name="email"
                      color="secondary"
                      {...register("email", {
                        required: "Email Address is required",
                        pattern:
                          /^([a-zA-Z0-9_\-.]+)@([a-zA-Z0-9_\-.]+)\.([a-zA-Z]{2,5})$/,
                      })}
                      error={Boolean(errors.email)}
                      helperText={errors.email?.message}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      name="password"
                      label="Password"
                      type="password"
                      id="password"
                      color="secondary"
                      {...register("password", {
                        required: "password should be min 6 and max 20 chars",
                        minLength: 6,
                        maxLength: 20,
                      })}
                      error={Boolean(errors.password)}
                      helperText={errors.password?.message}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Address"
                      multiline
                      rows={3}
                      name="address"
                      id="address"
                      color="secondary"
                      {...register("address", {
                        required: "Please Specify the correct details",
                        minLength: 5,
                      })}
                      error={Boolean(errors.address)}
                      helperText={errors.address?.message}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Checkbox value="allowExtraEmails" color="secondary" />
                      }
                      label="I want to receive marketing promotions and updates via email."
                    />
                  </Grid>
                </Grid>
                <Button
                  type="submit"
                  fullWidth
                  variant="contained"
                  color="secondary"
                  sx={{ mt: 3, mb: 2 }}
                >
                  Sign Up
                </Button>
                <Grid container justifyContent="center" style={{ p: 5 }}>
                  <Grid item>
                    <Link href="Login" variant="body2" color={"#7c004d"}>
                      Already have an account? Sign in
                    </Link>
                  </Grid>
                </Grid>
              </Box>
            </Box>
            {/* <Copyright sx={{ mt: 5 }} /> */}
          </Container>
        </Dialog>
      </div>
    </>
  );
}
