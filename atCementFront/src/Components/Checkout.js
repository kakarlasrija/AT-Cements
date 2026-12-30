import React, { useContext, useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useForm, Controller, FormProvider, useFormContext } from "react-hook-form";
import { ArrowLeft, ArrowRight, Check, Lock } from "lucide-react";
import { toast } from "react-toastify";
import { Cartcontext } from "../Context/shopContext";
import { createOrder } from "../Services/order-service";
import { getProductImage } from "../Utils/productImage";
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
                <strong>Cash on delivery (COD)</strong>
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
                <strong>UPI / instant bank transfer</strong>
                <span>Fast contractor settlement with tax invoice recorded to your order.</span>
              </div>
            </label>
            <label className={`radio-card ${field.value === "net_banking" ? "is-active" : ""}`}>
              <input
                type="radio"
                value="net_banking"
                checked={field.value === "net_banking"}
                onChange={field.onChange}
              />
              <div>
                <strong>Corporate card / NEFT net banking</strong>
                <span>Preferred for recurring project billing and bulk multi-truck loads.</span>
              </div>
            </label>
          </div>
        )}
      />
      <p className="checkout-disclaimer mono">
        Order is saved directly to MySQL with server-verified pricing. Payment capture is simulated for demo checkout.
      </p>
    </div>
  );
};

export default function CheckOut() {
  const navigate = useNavigate();
  const { state: cartItems, dispatch } = useContext(Cartcontext);
  const [activeStep, setActiveStep] = useState(0);
  const [submitting, setSubmitting] = useState(false);

  const userProfile = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem("userData") || "{}");
    } catch {
      return {};
    }
  }, []);

  useEffect(() => {
    if (!localStorage.getItem("tokenData")) {
      toast.info("Sign in to complete checkout");
      navigate("/login");
    }
  }, [navigate]);

  const methods = useForm({
    defaultValues: {
      name: userProfile.username || "",
      emailAddress: userProfile.email || "",
      phoneNumber: "",
      address1: "",
      pincode: "",
      country: "India",
      payment: "cod",
    },
  });

  const totals = useMemo(() => {
    const totalBags = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const subtotal = cartItems.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);
    const discountRate = totalBags >= 500 ? 0.05 : totalBags >= 200 ? 0.02 : 0;
    const discount = Math.round(subtotal * discountRate * 100) / 100;
    const discountedSubtotal = subtotal - discount;
    const shipping = discountedSubtotal >= 20000 || subtotal === 0 ? 0 : 300;
    const total = discountedSubtotal + shipping;
    return { totalBags, subtotal, discountRate, discount, shipping, total };
  }, [cartItems]);

  const handleNext = async (data) => {
    if (activeStep < steps.length - 1) {
      setActiveStep((s) => s + 1);
      return;
    }

    if (cartItems.length === 0) {
      toast.error("Your cart is empty");
      return;
    }

    setSubmitting(true);
    try {
      const payload = {
        name: data.name,
        emailAddress: data.emailAddress,
        phoneNumber: data.phoneNumber,
        address1: data.address1,
        pincode: data.pincode,
        country: data.country,
        payment: data.payment,
        items: cartItems.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
        })),
      };

      const savedOrder = await createOrder(payload);
      localStorage.setItem("lastOrderId", String(savedOrder.id));
      dispatch({ type: "CLEAR" });
      toast.success(`Order ${savedOrder.orderNumber} confirmed`);
      navigate(`/orders/${savedOrder.id}`);
    } catch (err) {
      const msg =
        err.response?.data?.message ||
        "Unable to save order. Please sign in again and retry.";
      toast.error(msg);
      if (err.response?.status === 401) {
        navigate("/login");
      }
    } finally {
      setSubmitting(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <div className="wrap checkout-empty-wrap">
          <div className="checkout-card checkout-done">
            <h2>No items to check out</h2>
            <p>Add cement bags from the catalog before scheduling dispatch.</p>
            <Link to="/products" className="btn-primary">
              Browse catalog
              <ArrowRight size={16} strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="wrap">
        <div className="checkout-top">
          <div>
            <h1>Dispatch checkout</h1>
            <p>Confirmed orders are stored in MySQL and accessible anytime in Order history.</p>
          </div>
          <Link to="/cart" className="back-crumb">
            <ArrowLeft size={16} strokeWidth={1.6} />
            Back to cart
          </Link>
        </div>

        <div className="checkout-layout">
          <div className="checkout-card">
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

            <FormProvider {...methods}>
              <form onSubmit={methods.handleSubmit(handleNext)} className="checkout-form">
                {activeStep === 0 && <BasicForm />}
                {activeStep === 1 && <ShippingForm />}
                {activeStep === 2 && <PaymentForm />}

                <div className="checkout-actions">
                  <button
                    type="button"
                    className="btn-secondary"
                    disabled={activeStep === 0 || submitting}
                    onClick={() => setActiveStep((s) => Math.max(0, s - 1))}
                  >
                    <ArrowLeft size={16} strokeWidth={1.6} />
                    Back
                  </button>
                  <button type="submit" className="btn-primary" disabled={submitting}>
                    {submitting
                      ? "Saving order..."
                      : activeStep === steps.length - 1
                        ? "Confirm & place order"
                        : "Continue"}
                    {!submitting && <ArrowRight size={16} strokeWidth={1.8} />}
                  </button>
                </div>
              </form>
            </FormProvider>
          </div>

          <aside className="checkout-summary">
            <div className="checkout-summary__head">
              <h2>Order summary</h2>
              <span className="mono">{totals.totalBags} bags</span>
            </div>

            <div className="checkout-items">
              {cartItems.map((item) => {
                const { src, isPhoto } = getProductImage(item.image);
                return (
                  <div className="checkout-item" key={item.id}>
                    <div
                      className="checkout-item__thumb"
                      style={isPhoto ? { padding: 0, overflow: "hidden" } : undefined}
                    >
                      <img
                        src={src}
                        alt={item.name}
                        style={isPhoto ? { objectFit: "cover", mixBlendMode: "normal" } : undefined}
                      />
                    </div>
                    <div className="checkout-item__meta">
                      <strong>{item.name}</strong>
                      <span className="mono">
                        {item.quantity} × ₹{Number(item.price).toLocaleString("en-IN")}
                      </span>
                    </div>
                    <span className="mono checkout-item__total">
                      ₹{(Number(item.price) * item.quantity).toLocaleString("en-IN")}
                    </span>
                  </div>
                );
              })}
            </div>

            <dl className="summary-specs checkout-summary__specs">
              <div>
                <dt>Subtotal</dt>
                <dd className="mono">₹{totals.subtotal.toLocaleString("en-IN")}</dd>
              </div>
              {totals.discount > 0 && (
                <div>
                  <dt>Volume discount ({Math.round(totals.discountRate * 100)}%)</dt>
                  <dd className="mono" style={{ color: "var(--lime)" }}>
                    −₹{totals.discount.toLocaleString("en-IN")}
                  </dd>
                </div>
              )}
              <div>
                <dt>Dispatch freight</dt>
                <dd className="mono">
                  {totals.shipping === 0 ? "Free" : `₹${totals.shipping}`}
                </dd>
              </div>
            </dl>

            <div className="checkout-summary__total">
              <span>Total payable</span>
              <span className="mono">₹{totals.total.toLocaleString("en-IN")}</span>
            </div>

            <div className="checkout-summary__secure mono">
              <Lock size={13} strokeWidth={1.8} />
              Totals recalculated server-side on save
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
