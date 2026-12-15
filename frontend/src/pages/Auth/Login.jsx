
import { useState } from "react";
import { useNavigate } from "react-router";

const Login = ({onLogin}) => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");
        setSuccess("");
        setLoading(true);

        try {
            const response = await fetch(
                "http://localhost:8080/api/auth/login",
                {
                    method: "POST",
                    credentials: "include",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await response.json().catch(() => null);

            if (!response.ok) {
                throw new Error(
                    data?.message ||
                    data?.error ||
                    "Invalid email or password"
                );
            }

            const userResponse = await fetch(
    "http://localhost:8080/api/auth/me",
    {
        credentials: "include"
    }
);

if (!userResponse.ok) {
    throw new Error("Could not retrieve logged-in user");
}

const userData = await userResponse.json();

onLogin(userData);
navigate("/", { replace: true });

        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-container">

            <h1>Welcome Back!</h1>

            <p>Open your Memory Jar and revisit your memories.</p>

            <form onSubmit={handleSubmit}>

                <label htmlFor="email">Email</label>
                <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <label htmlFor="password">Password</label>
                <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>

            </form>

            {error && <p className="error-message">{error}</p>}

            {success && <p className="success-message">{success}</p>}

        </div>
    );
}

export default Login;
