function StatsCard({ title, value }) {

    return (

        <div className="dashboard-card">

            <p style={{ color: "#9ca3af" }}>{title}</p>

            <h2>{value}</h2>

        </div>

    )

}

export default StatsCard