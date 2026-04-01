import { useState } from "react";
import { Routes, Route, Navigate, Link, useLocation } from "react-router-dom";

// pages
import Login from "./pages/Login";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Shop from "./pages/Shop";
import AddProduct from "./pages/AddProduct";
import MyProducts from "./pages/MyProducts";
import Cart from "./pages/Cart";

function App() {
  // 🔥 localStorage bilan state boshqarish
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const [cart, setCart] = useState([]);
  const location = useLocation();

  const ProtectedRoute = ({ children }) => {
    return user ? children : <Navigate to="/login" />;
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setUser(null);
  };

  const showNavbar = location.pathname !== "/login";

  return (
    <div style={{ padding: "20px" }}>
      {showNavbar && (
        <nav style={{ marginBottom: "20px" }}>
          <Link to="/">Home</Link>{" | "}
          <Link to="/about">About Us</Link>{" | "}
          <Link to="/contact">Contact</Link>{" | "}
          {user && (
            <>
              <Link to="/shop">Shop</Link>{" | "}
              <Link to="/add-product">Add Product</Link>{" | "}
              <Link to="/my-products">My Products</Link>{" | "}
              <Link to="/cart">Cart ({cart.reduce((a,c)=>a+c.qty,0)})</Link>{" | "}
              <button onClick={handleLogout}>Logout</button>
            </>
          )}
        </nav>
      )}

      <Routes>
        <Route path="/login" element={<Login onLogin={setUser} />} />
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        <Route
          path="/add-product"
          element={
            <ProtectedRoute>
              <AddProduct user={user} onProductAdded={()=>{}} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/my-products"
          element={
            <ProtectedRoute>
              <MyProducts user={user} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/shop"
          element={
            <ProtectedRoute>
              <Shop user={user} cart={cart} setCart={setCart} />
            </ProtectedRoute>
          }
        />

        <Route
          path="/cart"
          element={
            <ProtectedRoute>
              <Cart cart={cart} setCart={setCart} />
            </ProtectedRoute>
          }
        />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
}

export default App;