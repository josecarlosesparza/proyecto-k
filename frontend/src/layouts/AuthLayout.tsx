import { Outlet } from "react-router-dom";

const AuthLayout = () => {
    return (
        <div
            style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "100vh",
                background: "#f5f5f5"
            }}
        >
            <div
                style={{
                    width: "400px",
                    background: "#fff",
                    padding: "2rem",
                    borderRadius: "10px",
                    boxShadow: "0 0 15px rgba(0,0,0,.1)"
                }}
            >
                <Outlet />
            </div>
        </div>
    );
};

export default AuthLayout;