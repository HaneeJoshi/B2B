import axiosInstance from "../utils/axiosinstance";

export const registerBusiness = async (data) => {
    const response = await axiosInstance.post("/auth/register", data);
    return response.data;
};

export const loginBusiness = async (data) => {
    const response = await axiosInstance.post("/auth/login", data);

    localStorage.setItem(
        "access_token",
        response.data.access_token
    );

    return response.data;
};

export const getCurrentBusiness = async () => {
    const token = localStorage.getItem("access_token");

    const response = await axiosInstance.get(
        "/auth/me",
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return response.data;
};

export const logout = () => {
    localStorage.removeItem("access_token");
};