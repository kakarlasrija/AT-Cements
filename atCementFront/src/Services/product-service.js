import { myAxios } from "./helper";

export const getAllProducts = (query) => {
  return myAxios.get(`/Products/?q=${query}`).then((response) => response.data);
};

export const addProduct = (product) => {
  return myAxios
    .post("/Products/add", product)
    .then((response) => response.data);
};

export const findProduct = (productId) => {
  return myAxios
    .get(`Products/find/${productId}`)
    .then((response) => response.data);
};

// export const getProductByCategory = (product) => {
//   return myAxios
//     .get("Products/category/${catId}", product)
//     .then((response) => response.data);
// };

// export const updateProduct = (product) => {
//   return myAxios
//     .post("Products/update/${productId}", product)
//     .then((response) => response.data);
// };
