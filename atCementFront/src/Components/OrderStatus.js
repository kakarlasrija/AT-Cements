import React, { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, ArrowRight, Check, Printer, XCircle } from "lucide-react";
import { toast } from "react-toastify";
import { cancelOrder, getMyOrders, getOrderById } from "../Services/order-service";
import { getProductImage } from "../Utils/productImage";
import "./OrderStatus.css";

const formatDate = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export default function OrderStatus() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelling, setCancelling] = useState(false);

  useEffect(() => {
    if (!localStorage.getItem("tokenData")) {
      navigate("/login");
      return;
    }

    setLoading(true);
    const loadOrder = orderId
      ? getOrderById(orderId)
      : (() => {
          const lastId = localStorage.getItem("lastOrderId");
          if (lastId) return getOrderById(lastId);
          return getMyOrders().then((list) => (list && list.length > 0 ? list[0] : null));
        })();

    Promise.resolve(loadOrder)
      .then((data) => setOrder(data))
      .catch((err) => {
        if (err.response?.status === 401) {
          navigate("/login");
          return;
        }
        toast.error(err.response?.data?.message || "Order receipt not found");
      })
      .finally(() => setLoading(false));
  }, [orderId, navigate]);

  const handleCancel = async () => {
    if (!order || !window.confirm(`Cancel order ${order.orderNumber}?`)) return;
    setCancelling(true);
    try {
      const updated = await cancelOrder(order.id);
      setOrder(updated);
      toast.success(`Order ${updated.orderNumber} cancelled`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not cancel order");
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return (
      <div className="receipt-page">
        <div className="wrap receipt-empty mono">Loading order receipt...</div>
      </div>
    );
  }

  if (!order) {
    return (
      <div className="receipt-page">
        <div className="wrap receipt-empty">
          <h2>No orders found</h2>
          <p>Place an order from the catalog to view your dispatch receipt.</p>
          <Link to="/products" className="btn-primary">
            Browse catalog
            <ArrowRight size={16} strokeWidth={1.8} />
          </Link>
        </div>
      </div>
    );
  }

  const isCancelled = order.status === "CANCELLED";

  return (
    <div className="receipt-page">
      <div className="wrap receipt-wrap">
        <div className="receipt-nav-row no-print">
          <Link to="/orders" className="back-crumb">
            <ArrowLeft size={16} strokeWidth={1.6} />
            All orders
          </Link>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => window.print()}
          >
            <Printer size={15} strokeWidth={1.7} />
            Print receipt
          </button>
        </div>

        <div className="receipt-card">
          <div className="receipt-card__head">
            <div>
              <span className={`spec-tag ${isCancelled ? "spec-tag--cancelled" : "spec-tag--lime"}`}>
                {isCancelled ? <XCircle size={12} strokeWidth={2.2} /> : <Check size={12} strokeWidth={2.5} />}
                {order.status}
              </span>
              <h1>Dispatch receipt</h1>
              <p className="mono">{order.orderNumber} · Placed {formatDate(order.createdAt)}</p>
            </div>
            <div className="receipt-total-top">
              <span className="mono">Total amount</span>
              <strong className="mono">₹{Number(order.totalAmount).toLocaleString("en-IN")}</strong>
            </div>
          </div>

          <div className="receipt-meta-grid">
            <div>
              <span className="mono receipt-k">Customer</span>
              <strong>{order.customerName}</strong>
              <p>{order.emailAddress}</p>
              <p className="mono">{order.phoneNumber}</p>
            </div>
            <div>
              <span className="mono receipt-k">Delivery site</span>
              <strong>{order.addressLine}</strong>
              <p className="mono">{order.pincode}, {order.country}</p>
            </div>
            <div>
              <span className="mono receipt-k">Payment</span>
              <strong className="mono">{order.paymentMethod?.replace("_", " ")}</strong>
              <p className="mono">{order.totalBags} × 50 kg bags</p>
            </div>
          </div>

          <div className="receipt-items">
            <div className="receipt-items__head mono">
              <span>Item</span>
              <span>Qty</span>
              <span>Unit</span>
              <span>Total</span>
            </div>
            {(order.items || []).map((item) => {
              const { src, isPhoto } = getProductImage(item.image);
              return (
                <div className="receipt-item" key={item.id || item.productId}>
                  <div className="receipt-item__product">
                    <div
                      className="receipt-item__thumb"
                      style={isPhoto ? { padding: 0, overflow: "hidden" } : undefined}
                    >
                      <img
                        src={src}
                        alt={item.productName}
                        style={isPhoto ? { objectFit: "cover", mixBlendMode: "normal" } : undefined}
                      />
                    </div>
                    <div>
                      <strong>{item.productName}</strong>
                      <span className="mono">{item.categoryName || "Cement"}</span>
                    </div>
                  </div>
                  <span className="mono">{item.quantity}</span>
                  <span className="mono">₹{Number(item.unitPrice).toLocaleString("en-IN")}</span>
                  <span className="mono receipt-item__line">
                    ₹{Number(item.lineTotal).toLocaleString("en-IN")}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="receipt-summary">
            <div>
              <span>Subtotal</span>
              <span className="mono">₹{Number(order.subtotal).toLocaleString("en-IN")}</span>
            </div>
            {Number(order.discountAmount) > 0 && (
              <div>
                <span>Volume discount</span>
                <span className="mono receipt-discount">
                  −₹{Number(order.discountAmount).toLocaleString("en-IN")}
                </span>
              </div>
            )}
            <div>
              <span>Dispatch freight</span>
              <span className="mono">
                {Number(order.shippingCharge) === 0
                  ? "Free"
                  : `₹${Number(order.shippingCharge).toLocaleString("en-IN")}`}
              </span>
            </div>
            <div className="receipt-summary__grand">
              <span>Grand total</span>
              <span className="mono">₹{Number(order.totalAmount).toLocaleString("en-IN")}</span>
            </div>
          </div>

          <div className="receipt-card__foot no-print">
            {!isCancelled && order.status === "CONFIRMED" && (
              <button
                type="button"
                className="btn-secondary receipt-cancel-btn"
                disabled={cancelling}
                onClick={handleCancel}
              >
                {cancelling ? "Cancelling..." : "Cancel order"}
              </button>
            )}
            <Link to="/orders" className="btn-secondary">
              View order history
            </Link>
            <Link to="/products" className="btn-primary">
              Continue shopping
              <ArrowRight size={16} strokeWidth={1.8} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
