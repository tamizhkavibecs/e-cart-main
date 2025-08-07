// import { createStore, applyMiddleware, combineReducers } from 'redux';
// import { thunk } from 'redux-thunk';
// import { cartReducer } from './reducers/cartReducer';

// const rootReducer = combineReducers({
//     cart: cartReducer
// });

// export const store = createStore(rootReducer, applyMiddleware(thunk));
// src/redux/store.js
import { createStore, applyMiddleware, combineReducers } from "redux";
import { thunk } from "redux-thunk";
import { cartReducer } from "./reducers/cartReducer";
import { authReducer } from "./reducers/authReducer"; // Import the auth reducer

const rootReducer = combineReducers({
  cart: cartReducer,
  auth: authReducer, // Add the auth reducer to the store
});

export const store = createStore(rootReducer, applyMiddleware(thunk));
