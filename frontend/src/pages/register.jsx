import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerBusiness } from "../services/authservice";

function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({

        business_name: "",
        owner_name: "",
        gst_number: "",
        phone: "",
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

            await registerBusiness(form);

            alert("Registration Successful");

            navigate("/");

        }

        catch (err) {
            console.log(err.response);

            alert(JSON.stringify(err.response?.data, null, 2));
        }

            };

    return (

        <div className="container mt-5">

            <h2>Register</h2>

            <form onSubmit={handleSubmit}>

                <input
                    className="form-control mb-2"
                    placeholder="Business Name"
                    name="business_name"
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-2"
                    placeholder="Owner Name"
                    name="owner_name"
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-2"
                    placeholder="GST Number"
                    name="gst_number"
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-2"
                    placeholder="Phone"
                    name="phone"
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-2"
                    placeholder="Email"
                    type="email"
                    name="email"
                    onChange={handleChange}
                />

                <input
                    className="form-control mb-3"
                    placeholder="Password"
                    type="password"
                    name="password"
                    onChange={handleChange}
                />

                <button
                    className="btn btn-success"
                >
                    Register
                </button>

            </form>

            <br />

            <Link to="/">

                Already have an account?

            </Link>

        </div>

    );
}

export default Register;