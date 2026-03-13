import Sidebar from "../components/Sidebar";
import AdminNavbar from "../components/AdminNavbar";
import { Outlet } from "react-router-dom";

function AdminLayout() {

  return (

    <div className="layout">

      <Sidebar />

      <div className="main">

        <AdminNavbar />

        <div className="content">
          <Outlet />
        </div>

      </div>

    </div>

  );

}

export default AdminLayout;