import "../assests/Dashboard.css"
import { FaUsers, FaBox, FaChartLine, FaClock } from "react-icons/fa";

function AdminDashboard() {

  return (

    <div className="dashboard-container">

      <h1>Dashboard</h1>

      <div className="cards">

        <div className="card">
          <p>Total Users</p>
          <h2>40,689</h2>
          <FaUsers className="card-icon" />
        </div>

        <div className="card">
          <p>Total Orders</p>
          <h2>10293</h2>
          <FaBox className="card-icon" />
        </div>

        <div className="card">
          <p>Total Sales</p>
          <h2>$89,000</h2>
          <FaChartLine className="card-icon" />
        </div>

        <div className="card">
          <p>Pending Orders</p>
          <h2>2040</h2>
          <FaClock className="card-icon" />
        </div>

      </div>

      <div className="chart-box">

        <h3>Sales Details</h3>

        <img
          className="chart-img"
          src="https://quickchart.io/chart?c={type:'line',data:{labels:['Jan','Feb','Mar','Apr','May','Jun'],datasets:[{label:'Sales',data:[10,20,15,30,25,40]}]}}"
          alt="chart"
        />

      </div>

      <div className="table-box">

        <h3>Deals Details</h3>

        <table className="deals-table">

          <thead>
            <tr>
              <th>Product Name</th>
              <th>Location</th>
              <th>Date - Time</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>

            <tr>
              <td className="product-cell">
                <img
                  src="https://via.placeholder.com/40"
                  alt="product"
                />
                Apple Watch
              </td>

              <td>New York</td>

              <td>12 Sep 2025</td>

              <td>$34,295</td>

              <td>
                <span className="status delivered">
                  Delivered
                </span>
              </td>
            </tr>

            <tr>
              <td className="product-cell">
                <img
                  src="https://via.placeholder.com/40"
                  alt="product"
                />
                Samsung Buds
              </td>

              <td>London</td>

              <td>13 Sep 2025</td>

              <td>$12,500</td>

              <td>
                <span className="status pending">
                  Pending
                </span>
              </td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>

  )

}

export default AdminDashboard