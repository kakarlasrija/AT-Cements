import React, { useState } from "react";
import "./Checkout.css";
import { Typography, Stepper, Step, StepLabel } from "@material-ui/core";
import {
  useForm,
  Controller,
  FormProvider,
  useFormContext,
} from "react-hook-form";
import Radio from "@mui/material/Radio";
import RadioGroup from "@mui/material/RadioGroup";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";
import { addOrderdetails } from "../Auth/auth";

import { useNavigate } from "react-router-dom";

function getSteps() {
  return ["Basic information", "Personal Information", "Payment"];
}

const BasicForm = () => {
  const { control } = useFormContext();
  return (
    <>
      <Controller
        control={control}
        name="name"
        render={({ field }) => (
          <input
            required
            className="textInput"
            id="name"
            label="Name"
            placeholder="Enter Your Name"
            {...field}
          />
        )}
      />

      <Controller
        control={control}
        name="emailAddress"
        render={({ field }) => (
          <input
            required
            className="textInput"
            id="email"
            label="E-mail"
            placeholder="Enter Your E-mail Address"
            {...field}
          />
        )}
      />

      <Controller
        control={control}
        name="phoneNumber"
        render={({ field }) => (
          <input
            required
            className="textInput"
            id="phone-number"
            label="Phone Number"
            placeholder="Enter Your Phone Number"
            {...field}
          />
        )}
      />
    </>
  );
};

const PersonalForm = () => {
  const { control } = useFormContext();
  return (
    <>
      <Controller
        control={control}
        name="address1"
        render={({ field }) => (
          <input
            required
            className="textInput"
            id="address1"
            label="Address 1"
            placeholder="Enter Your Address 1"
            {...field}
          />
        )}
      />
      <Controller
        control={control}
        name="pincode"
        render={({ field }) => (
          <input
            required
            className="textInput"
            id="pincode"
            label="pincode"
            placeholder="Enter Your pincode"
            {...field}
          />
        )}
      />
      <Controller
        control={control}
        name="country"
        render={({ field }) => (
          <input
            required
            className="textInput"
            id="country"
            label="Country"
            placeholder="Enter Your Country Name"
            {...field}
          />
        )}
      />
    </>
  );
};
const PaymentForm = () => {
  const { control } = useFormContext();
  const [value, setValue] = React.useState("cod");

  const handleChange = (event) => {
    setValue(event.target.value);
  };
  return (
    <>
      <FormControl>
        <FormLabel id="demo-controlled-radio-buttons-group">
          <span className="spancolor">Payment Options</span>
        </FormLabel>
        <Controller
          control={control}
          name="payment"
          render={({ field }) => (
            <RadioGroup
              aria-labelledby="demo-controlled-radio-buttons-group"
              name="controlled-radio-buttons-group"
              value={value}
              onChange={handleChange}
              {...field}
            >
              <FormControlLabel value="cod" control={<Radio />} label="COD" />
              <FormControlLabel value="upi" control={<Radio />} label="UPI" />
            </RadioGroup>
          )}
        />
      </FormControl>
    </>
  );
};

function getStepContent(step) {
  switch (step) {
    case 0:
      return <BasicForm />;
    case 1:
      return <PersonalForm />;
    case 2:
      return <PaymentForm />;
    default:
      return "unknown step";
  }
}

export default function CheckOut() {
  const methods = useForm({
    defaultValues: {
      name: "",
      emailAddress: "",
      phoneNumber: "",
      address1: "",
      pincode: "",
      country: "",
      payment: "",
    },
  });
  const [activeStep, setActiveStep] = useState(0);
  const [skippedSteps, setSkippedSteps] = useState([]);
  const steps = getSteps();

  const handleNext = (data) => {
    console.log(data);
    let orderData = JSON.stringify(data);
    addOrderdetails(orderData);
    if (activeStep === steps.length - 1) {
      setActiveStep(activeStep + 1);
    } else {
      setActiveStep(activeStep + 1);
      setSkippedSteps(
        skippedSteps.filter((skipItem) => skipItem !== activeStep)
      );
    }
  };

  const handleBack = () => {
    setActiveStep(activeStep - 1);
  };

  const navigate = useNavigate();

  const openOrderStatus = () => {
    navigate("../orderStatus");
  };

  return (
    <>
      <div className="steppercard">
        <div className="card">
          <div className="modeName">
            <Stepper alternativeLabel activeStep={activeStep}>
              {steps.map((step, index) => {
                const labelProps = {};
                const stepProps = {};
                return (
                  <Step {...stepProps} key={index}>
                    <StepLabel {...labelProps}>{step}</StepLabel>
                  </Step>
                );
              })}
            </Stepper>
          </div>
          {activeStep === steps.length ? (
            <Typography variant="h6" align="center">
              Thank You
              <p>Click here to View Order Status</p>
              <button
                type="button"
                className="button"
                onClick={openOrderStatus}
              >
                Order Details
              </button>
            </Typography>
          ) : (
            <>
              <FormProvider {...methods}>
                <form onSubmit={methods.handleSubmit(handleNext)}>
                  <div className="Data">{getStepContent(activeStep)}</div>
                  <div className="dataAction">
                    <button
                      type="button"
                      className="button"
                      disabled={activeStep === 0}
                      onClick={handleBack}
                    >
                      back
                    </button>
                    <button
                      className="button"
                      variant="contained"
                      type="submit"
                      color="buttoncolor"
                    >
                      {activeStep === steps.length - 1 ? "Finish" : "Next"}
                    </button>
                  </div>
                </form>
              </FormProvider>
            </>
          )}
        </div>
      </div>
    </>
  );
}
