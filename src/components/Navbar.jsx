import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {

    const {user, logout} = useAuth()
    const navigate = useNavigate()

    function handleLogout() {
        logout()
        navigate("/auth")
    }

    return (
        <nav className="navbar">
            <div className="logo-container">
                <Link to={"/"} className="logo">ShopHub</Link>
            </div>
            <div className="nav-contents">
                <div>
                    <Link to={"/"} className="home-link">Home</Link>
                </div>
                <div>
                    <Link to={"/checkout"} className="cart-link">Cart</Link>
                </div>
            </div>
            <div className="auth-link">
                {!user ? (
                    <div>
                    <Link to={"/auth"} className="login-link">Login</Link>
                    <Link to={"/auth"} className="signup-link">Signup</Link>
                </div>
                ) : 
                (
                <div>
                    <span>Hello, {user.email}</span>
                    <button onClick={handleLogout}>Logout</button>
                </div>
            )}
            </div>
        </nav>
    )
}