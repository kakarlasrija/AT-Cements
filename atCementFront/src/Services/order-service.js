import { privateAxios } from "./helper";

export const createOrder = (orderPayload) => {
  return privateAxios.post("/Orders", orderPayload).then((resp) => resp.data);
};

export const getMyOrders = () => {
  return privateAxios.get("/Orders/my").then((resp) => resp.data);
};

export const getOrderById = (orderId) => {
  return privateAxios.get(`/Orders/${orderId}`).then((resp) => resp.data);
};

export const cancelOrder = (orderId) => {
  return privateAxios.patch(`/Orders/${orderId}/cancel`).then((resp) => resp.data);
};
