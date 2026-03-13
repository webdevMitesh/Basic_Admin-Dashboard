import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = (e) => {

        e.preventDefault();

        if (email === "admin@gmail.com" && password === "admin123") {

            localStorage.setItem("role", "admin");

            navigate("/admin/dashboard");

        } else {

            localStorage.setItem("role", "user");

            navigate("/");

        }

    };

    return (

        <div className="form-box">

            <h2>Login</h2>

            <form onSubmit={handleLogin} className="product-form">

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button type="submit">Login</button>

            </form>

        </div>

    );
}

export default Login;