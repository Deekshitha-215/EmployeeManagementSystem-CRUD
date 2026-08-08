import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

function Layout() {
    return (
        <div style={{ display: "flex" }}>
            <Navbar />

            <div
                style={{
                    marginLeft: "240px",
                    width: "100%",
                    minHeight: "100vh"
                }}
            >
                <Outlet />
            </div>
        </div>
    );
}

export default Layout;