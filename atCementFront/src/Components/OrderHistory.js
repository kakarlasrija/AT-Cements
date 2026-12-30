import React, { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check, Package, XCircle } from "lucide-react";
import { toast } from "react-toastify";
import { cancelOrder, getMyOrders } from "../Services/order-service";
import { getProductImage } from "../Utils/productImage";
import "./OrderHistory.css";

const formatDate = (iso) => {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

export default function OrderHistory() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    if (!localStorage.getItem("tokenData")) {
      navigate("/login");
      return;
    }

    setLoading(true);
    getMyOrders()
      .then((data) => setOrders(Array.isArray(data) ? data : []))
      .catch((err) => {
        if (err.response?.status === 401) {
          toast.info("Please sign in to view your orders");
          navigate("/login");
          return;
        }
        toast.error(err.response?.data?.message || "Failed to load orders");
      })
      .finally(() => setLoading(false));
  }, [navigate]);

  const stats = useMemo(() => {
    const active = orders.filter((o) => o.status !== "CANCELLED");
    const totalBags = active.reduce((sum, o) => sum + (o.totalBags || 0), 0);
    const totalSpend = active.reduce((sum, o) => sum + Number(o.totalAmount || 0), 0);
    return {
      totalOrders: orders.length,
      activeCount: active.length,
      totalBags,
      totalSpend,
    };
  }, [orders]);

  const handleCancel = async (order) => {
    if (!window.confirm(`Cancel order ${order.orderNumber}?`)) return;
    setCancellingId(order.id);
    try {
      const updated = await cancelOrder(order.id);
      setOrders((prev) => prev.map((o) => (o.id === updated.id ? updated : o)));
      toast.success(`Order ${updated.orderNumber} cancelled`);
    } catch (err) {
      toast.error(err.response?.data?.message || "Could not cancel order");
    } finally {
      setCancellingId(null);
    }
  };

  return (
    <div className="orders-page">
      <div className="orders-header">
        <div className="wrap orders-header__inner">
          <div>
            <h1>Order history</h1>
            <p>All placed wholesale orders persisted in MySQL for your account.</p>
          </div>
          <Link to="/products" className="btn-primary">
            New order
            <ArrowRight size={16} strokeWidth={1.8} />
          </Link>
        </div>
      </div>

      <div className="wrap orders-body">
        <div className="orders-kpis">
          <div>
            <span className="mono orders-k">Total orders</span>
            <strong className="mono">{stats.totalOrders}</strong>
          </div>
          <div>
            <span className="mono orders-k">Active orders</span>
            <strong className="mono">{stats.activeCount}</strong>
          </div>
          <div>
            <span className="mono orders-k">Bags ordered</span>
            <strong className="mono">{stats.totalBags}</strong>
          </div>
          <div>
            <span className="mono orders-k">Active value</span>
            <strong className="mono">₹{stats.totalSpend.toLocaleString("en-IN")}</strong>
          </div>
        </div>

        {loading ? (
          <div className="orders-empty mono">Loading your orders...</div>
        ) : orders.length === 0 ? (
          <div className="orders-empty">
            <Package size={28} strokeWidth={1.6} />
            <h2>No orders yet</h2>
            <p>Add cement bags to your cart and complete checkout to track them here.</p>
            <Link to="/products" className="btn-primary">
              Browse catalog
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => {
              const isCancelled = order.status === "CANCELLED";
              return (
                <article className="order-card" key={order.id}>
                  <div className="order-card__top">
                    <div className="order-card__id">
                      <span className="mono order-num">{order.orderNumber}</span>
                      <span className="mono order-date">{formatDate(order.createdAt)}</span>
                    </div>
                    <span className={`spec-tag ${isCancelled ? "order-status--cancelled" : "spec-tag--lime"}`}>
                      {isCancelled ? <XCircle size={12} strokeWidth={2.2} /> : <Check size={12} strokeWidth={2.5} />}
                      {order.status}
                    </span>
                  </div>

                  <div className="order-card__mid">
                    <div className="order-thumbs">
                      {(order.items || []).slice(0, 4).map((item) => {
                        const { src, isPhoto } = getProductImage(item.image);
                        return (
                          <div
                            key={item.id || item.productId}
                            className="order-thumb"
                            title={`${item.productName} × ${item.quantity}`}
                            style={isPhoto ? { padding: 0, overflow: "hidden" } : undefined}
                          >
                            <img
                              src={src}
                              alt={item.productName}
                              style={isPhoto ? { objectFit: "cover", mixBlendMode: "normal" } : undefined}
                            />
                          </div>
                        );
                      })}
                      <div className="order-items-summary">
                        <strong>
                          {(order.items || []).map((i) => i.productName).join(", ")}
                        </strong>
                        <span className="mono">
                          {order.totalBags} bags · {order.addressLine}, {order.pincode}
                        </span>
                      </div>
                    </div>

                    <div className="order-price-block">
                      <span className="mono order-pay">{order.paymentMethod?.replace("_", " ")}</span>
                      <strong className="mono order-total">
                        ₹{Number(order.totalAmount).toLocaleString("en-IN")}
                      </strong>
                    </div>
                  </div>

                  <div className="order-card__actions">
                    {!isCancelled && order.status === "CONFIRMED" && (
                      <button
                        type="button"
                        className="btn-secondary order-cancel-btn"
                        disabled={cancellingId === order.id}
                        onClick={() => handleCancel(order)}
                      >
                        {cancellingId === order.id ? "Cancelling..." : "Cancel order"}
                      </button>
                    )}
                    <Link to={`/orders/${order.id}`} className="btn-dark">
                      View receipt
                      <ArrowUpRight size={15} strokeWidth={1.9} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
