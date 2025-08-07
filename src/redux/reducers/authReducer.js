// src/redux/reducers/authReducer.js
const initialState = {
  isAuthenticated: false,
  user: null, // Will hold user info like { id, userName, emailId, role }
  error: null,
};

// Helper: Get initial state from localStorage if it exists
const getInitialState = () => {
  try {
    const storedState = localStorage.getItem("authState");
    if (storedState === null) return initialState;
    const parsedState = JSON.parse(storedState);
    // Ensure we have a valid structure before using it
    if (parsedState.isAuthenticated && parsedState.user) {
      return parsedState;
    }
  } catch (e) {
    console.error("Could not parse auth state from localStorage", e);
  }
  return initialState;
};

export const authReducer = (state = getInitialState(), action) => {
  switch (action.type) {
    case "LOGIN_SUCCESS":
      const newState = {
        ...state,
        isAuthenticated: true,
        user: action.payload,
        error: null,
      };
      // Save state to localStorage for persistence
      localStorage.setItem("authState", JSON.stringify(newState));
      return newState;

    case "LOGIN_FAIL":
      return {
        ...state,
        isAuthenticated: false,
        user: null,
        error: action.payload,
      };

    case "LOGOUT":
      // Clear state and localStorage
      localStorage.removeItem("authState");
      return initialState;

    case "REGISTER_SUCCESS":
      return {
        ...state,
        error: null, // Clear any previous errors
      };

    default:
      return state;
  }
};
