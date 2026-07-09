import { useEffect, useState } from "react";
import { getCurrentBusiness } from "../services/authservice";

function Dashboard() {

    const [business, setBusiness] = useState(null);

    useEffect(() => {

        loadBusiness();

    }, []);

    const loadBusiness = async () => {

        try {

            const data = await getCurrentBusiness();

            setBusiness(data);

        }

        catch {

            alert("Please Login");

        }

    };

    return (

        <div className="container mt-5">

            <h2>Dashboard</h2>

            {business && (

                <div>

                    <h4>

                        Welcome

                        {" "}

                        {business.business_name}

                    </h4>

                    <p>{business.email}</p>

                </div>

            )}

        </div>

    );

}

export default Dashboard;