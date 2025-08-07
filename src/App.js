// src/App.js
import { Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux"; // Import useSelector

// Components
import Header from "./components/Header";
import Home from "./components/Home";
import Products from "./components/Products";
import ProductDetails from "./components/ProductDetails";
import Cart from "./components/Cart";
import Users from "./components/Users";
import Login from "./components/Login";
import Register from "./components/Register";
import NotFound from "./components/NotFound";

// Route Protection
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";

function App() {
  const { isAuthenticated } = useSelector((state) => state.auth);

  return (
    <>
      <Header />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* If user is NOT logged in, /products redirects to login */}
        <Route path="/products" element={<ProtectedRoute />}>
          <Route index element={<Products />} />
          <Route path=":id" element={<ProductDetails />} />
        </Route>

        {/* Routes protected for ANY logged-in user */}
        <Route element={<ProtectedRoute />}>
          <Route path="/cart" element={<Cart />} />
        </Route>

        {/* Routes protected for ADMINS ONLY */}
        <Route element={<ProtectedRoute />}>
          <Route path="/users" element={<Users />} />
        </Route>

        {/* Not Found Page */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
