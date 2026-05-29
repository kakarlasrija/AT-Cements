//isLoggedIn

export const isLoggedIn = () => {
  let data = localStorage.getItem("data");
  if (data != null) return true;
  else return false;
};
//do Login

export const doLogin = (data, next) => {
  let token = JSON.stringify(data.token);
  localStorage.setItem("tokenData", token);
  localStorage.setItem("userData", JSON.stringify(data));
  next();
};

//do Logout

export const doLogout = (next) => {
  localStorage.removeItem("data");
  next();
};

//get CurrentUser

export const getCurrentUserDetail = () => {
  if (isLoggedIn) {
    return JSON.parse(localStorage.getItem("data"));
  } else {
    return false;
  }
};

//add OrderDetails

export const addOrderdetails = (data) => {
  localStorage.setItem("orderData", data);
};

//do Refresh
export const doRefresh = () => {
  window.location.reload();
};
