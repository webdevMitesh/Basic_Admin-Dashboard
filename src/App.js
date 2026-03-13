import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Cart from "./pages/Cart";
import Home from "./pages/Home";
import Products from "./pages/Products";

import AdminProducts from "./pages/AdminProducts";
import AdminLayout from "./layout/AdminLayout";
import AdminDashboard from "./pages/AdminDashboard";
import AddProduct from "./pages/AddProduct";

import MainLayout from "./layout/MainLayout";
import AdminRoute from "./components/AdminRoute";

function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* USER LAYOUT */}
        <Route element={<MainLayout />}>

          <Route index element={<Home />} />
          <Route path="products" element={<Products />} />
          <Route path="cart" element={<Cart />} />

        </Route>

        {/* AUTH */}
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* ADMIN PANEL */}
        <Route
          path="/admin/*"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="add-product" element={<AddProduct />} />
        </Route>

      </Routes>

    </BrowserRouter>

  );

}

export default App;