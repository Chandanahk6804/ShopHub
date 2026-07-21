import { Link } from "react-router-dom";

export default function Navbar() {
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
                <div>
                    <Link to={"/auth"} className="login-link">Login</Link>
                </div>
                <div>
                    <Link to={"/auth"} className="signup-link">Signup</Link>
                </div>
            </div>
        </nav>
    )
}