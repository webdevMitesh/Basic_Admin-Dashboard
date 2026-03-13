function Navbar() {

    return (

        <div
            style={{
                height: "70px",
                background: "#ffffff",
                borderBottom: "1px solid #e5e7eb",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                padding: "0 30px"
            }}
        >

            <input
                type="text"
                placeholder="Search"
                style={{
                    width: "300px",
                    padding: "8px 15px",
                    borderRadius: "20px",
                    border: "1px solid #ddd"
                }}
            />

            <div style={{ display: "flex", alignItems: "center", gap: "15px" }}>
                <span>English</span>

                <img
                    src="https://i.pravatar.cc/40"
                    alt="User"
                    style={{ borderRadius: "50%" }}
                />

                <span>User</span>
            </div>

        </div>

    );

}

export default Navbar;