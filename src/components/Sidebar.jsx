import { NavLink } from "react-router-dom";
import { FaTachometerAlt, FaBoxOpen, FaShoppingCart, FaCog, FaHome } from "react-icons/fa";

function Sidebar() {

  const role = localStorage.getItem("role");

  return (
    <div className="sidebar">

      <h2>DashStack</h2>

      <div className="menu">

        {role === "admin" ? (
          <>
            <NavLink to="/admin/dashboard">
              <FaTachometerAlt /> Dashboard
            </NavLink>

            <NavLink to="/admin/products">
              <FaBoxOpen /> Products
            </NavLink>

            <NavLink to="/admin/orders">
              <FaShoppingCart /> Orders
            </NavLink>

            <NavLink to="/admin/settings">
              <FaCog /> Settings
            </NavLink>
          </>
        ) : (
          <>
            <NavLink to="/">
              <FaHome /> Home
            </NavLink>

            <NavLink to="/products">
              <FaBoxOpen /> Products
            </NavLink>

            <NavLink to="/cart">
              <FaShoppingCart /> Cart
            </NavLink>
          </>
        )}

      </div>

    </div>
  );
}

export default Sidebar;