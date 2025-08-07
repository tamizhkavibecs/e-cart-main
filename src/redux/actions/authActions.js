// src/redux/actions/authActions.js
export const loginSuccess = (user) => {
  // We don't want to store the password in our Redux state
  const { password, ...userToStore } = user;
  return {
    type: "LOGIN_SUCCESS",
    payload: userToStore,
  };
};

export const loginFail = (error) => {
  return {
    type: "LOGIN_FAIL",
    payload: error,
  };
};

export const logout = () => {
  return {
    type: "LOGOUT",
  };
};

export const registerSuccess = () => {
  return {
    type: "REGISTER_SUCCESS",
  };
};
