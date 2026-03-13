import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

function MainLayout() {

  return (

    <div className="layout">

      {/* Sidebar */}
      <Sidebar />

      <div className="main">

        {/* Top Navbar */}
        <Navbar />

        {/* Page Content */}
        <div className="content">
          <Outlet />
        </div>

      </div>

    </div>

  );

}

export default MainLayout;