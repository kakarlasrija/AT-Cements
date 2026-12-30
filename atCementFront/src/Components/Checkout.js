import React, { useState } from "react";
import { useForm, Controller, FormProvider, useFormContext } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { Check, ArrowRight, ArrowLeft } from "lucide-react";
import { addOrderdetails } from "../Auth/auth";
import "./Checkout.css";

const steps = ["Contact details", "Site delivery", "Payment"];

const BasicForm = () => {
  const { control } = useFormContext();
  return (
    <div className="checkout-fields">
      <label className="field-label">
        <span>Full name</span>
        <Controller
          control={control}
          name="name"
          render={({ field }) => (
            <input required className="field-input" placeholder="e.g. Rajesh Kumar" {...field} />
          )}
        />
      </label>
      <label className="field-label">
        <span>Email address</span>
        <Controller
          control={control}
          name="emailAddress"
          render={({ field }) => (
            <input required type="email" className="field-input" placeholder="name@company.com" {...field} />
          )}
        />
      </label>
      <label className="field-label">
        <span>Phone number</span>
        <Controller
          control={control}
          name="phoneNumber"
          render={({ field }) => (
            <input required type="tel" className="field-input mono" placeholder="10-digit mobile" {...field} />
          )}
        />
      </label>
    </div>
  );
};

const ShippingForm = () => {
  const { control } = useFormContext();
  return (
    <div className="checkout-fields">
      <label className="field-label">
        <span>Site or delivery address</span>
        <Controller
          control={control}
          name="address1"
          render={({ field }) => (
            <input required className="field-input" placeholder="Plot / street / landmark" {...field} />
          )}
        />
      </label>
      <div className="checkout-fields__row">
        <label className="field-label">
          <span>Pincode</span>
          <Controller
            control={control}
            name="pincode"
            render={({ field }) => (
              <input required className="field-input mono" placeholder="500090" {...field} />
            )}
          />
        </label>
        <label className="field-label">
          <span>Country</span>
          <Controller
            control={control}
            name="country"
            render={({ field }) => (
              <input required className="field-input" placeholder="India" {...field} />
            )}
          />
        </label>
      </div>
    </div>
  );
};

const PaymentForm = () => {
  const { control } = useFormContext();
  return (
    <div className="checkout-fields">
      <span className="field-section-label">Settlement method</span>
      <Controller
        control={control}
        name="payment"
        render={({ field }) => (
          <div className="radio-cards">
            <label className={`radio-card ${field.value === "cod" ? "is-active" : ""}`}>
              <input
                type="radio"
                value="cod"
                checked={field.value === "cod"}
                onChange={field.onChange}
              />
              <div>
                <strong>Cash on delivery</strong>
                <span>Pay directly at site upon bag unloading verification.</span>
              </div>
            </label>
            <label className={`radio-card ${field.value === "upi" ? "is-active" : ""}`}>
              <input
                type="radio"
                value="upi"
                checked={field.value === "upi"}
                onChange={field.onChange}
              />
              <div>
                <strong>UPI or net banking</strong>
                <span>Instant settlement with GST tax invoice attached.</span>
              </div>
            </label>
          </div>
        )}
      />
    </div>
  );
};

export default function CheckOut() {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const methods = useForm({
    defaultValues: {
      name: "",
      emailAddress: "",
      phoneNumber: "",
      address1: "",
      pincode: "",
      country: "India",
      payment: "cod",
    },
  });

  const handleNext = (data) => {
    if (activeStep === steps.length - 1) {
      addOrderdetails(JSON.stringify(data));
      setActiveStep(activeStep + 1);
    } else {
      setActiveStep(activeStep + 1);
    }
  };

  return (
    <div className="checkout-page">
      <div className="wrap checkout-wrap">
        <div className="checkout-card">
          <div className="checkout-card__head">
            <h1>Dispatch checkout</h1>
            <p>Schedule terminal delivery and payment details for your order.</p>
          </div>

          {activeStep < steps.length && (
            <ol className="step-bar">
              {steps.map((label, idx) => (
                <li
                  key={label}
                  className={`step-bar__item ${idx === activeStep ? "is-active" : ""} ${idx < activeStep ? "is-done" : ""}`}
                >
                  <span className="step-bar__num mono">
                    {idx < activeStep ? <Check size={12} strokeWidth={2.5} /> : idx + 1}
                  </span>
                  <span>{label}</span>
                </li>
              ))}
            </ol>
          )}

          {activeStep === steps.length ? (
            <div className="checkout-done">
              <div className="checkout-done__icon">
                <Check size={24} strokeWidth={2} />
              </div>
              <h2>Order scheduled</h2>
              <p>Your delivery details have been logged. Review the dispatch receipt below.</p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => navigate("/orderStatus")}
              >
                View order receipt
                <ArrowRight size={16} strokeWidth={1.6} />
              </button>
            </div>
          ) : (
            <FormProvider {...methods}>
              <form onSubmit={methods.handleSubmit(handleNext)} className="checkout-form">
                {activeStep === 0 && <BasicForm />}
                {activeStep === 1 && <ShippingForm />}
                {activeStep === 2 && <PaymentForm />}

                <div className="checkout-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    disabled={activeStep === 0}
                    onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
                  >
                    <ArrowLeft size={16} strokeWidth={1.6} />
                    Back
                  </button>
                  <button type="submit" className="btn-primary">
                    {activeStep === steps.length - 1 ? "Place order" : "Continue"}
                    <ArrowRight size={16} strokeWidth={1.6} />
                  </button>
                </div>
              </form>
            </FormProvider>
          )}
        </div>
      </div>
    </div>
  );
}
