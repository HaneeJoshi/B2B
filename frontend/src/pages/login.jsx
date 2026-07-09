import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginBusiness } from "../services/authservice";

function Login() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        email: "",
        password: "",
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            await loginBusiness(form);

            alert("Login Successful");

            navigate("/dashboard");

        } catch (err) {

            alert(
                err.response?.data?.detail ||
                "Login Failed"
            );

        }
    };

    return (

        <div className="container mt-5">

            <h2>Login</h2>

            <form onSubmit={handleSubmit}>

                <div className="mb-3">

                    <label>Email</label>

                    <input
                        className="form-control"
                        name="email"
                        type="email"
                        onChange={handleChange}
                        required
                    />

                </div>

                <div className="mb-3">

                    <label>Password</label>

                    <input
                        className="form-control"
                        name="password"
                        type="password"
                        onChange={handleChange}
                        required
                    />

                </div>

                <button
                    className="btn btn-primary"
                >
                    Login
                </button>

            </form>

            <br />

            <Link to="/register">

                Don't have an account?

            </Link>

        </div>

    );
}

export default Login;