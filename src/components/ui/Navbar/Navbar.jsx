import { Link, NavLink, useNavigate } from "react-router-dom";
import styles from "./Navbar.module.css";
import logo from "../../../assets/images/freshcart-logo.svg";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";
import { BiLogInCircle, BiLogOutCircle } from "react-icons/bi";
import Button from "../Button/Button";
import { useContext } from "react";
import { userContext } from "../../context/UserContext";
import { AiOutlineShoppingCart } from "react-icons/ai";
import { CartContext } from "../../context/CartContext";
import toast from "react-hot-toast";

function Navbar() {
  const user = useContext(userContext);
  const cart = useContext(CartContext);
  const navigate = useNavigate();

  function handleLogout() {
    user?.setUser(null);
    toast.success("Logged out successfully");
    localStorage.removeItem("userToken");
    navigate("/login");
  }

  return (
    <header className="fixed-top bg-body-tertiary">
      <nav className="navbar navbar-expand-lg container">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">
            <img src={logo} alt="FreshCart Logo" />
          </Link>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <NavLink className="nav-link" to="/">
                  Home
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/products">
                  Products
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/categories">
                  Categories
                </NavLink>
              </li>
              <li className="nav-item">
                <NavLink className="nav-link" to="/brands">
                  Brands
                </NavLink>
              </li>
              {user?.user && (
                <>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/wishlist">
                      Wishlist
                    </NavLink>
                  </li>
                  <li className="nav-item">
                    <NavLink className="nav-link" to="/allorders">
                      Orders
                    </NavLink>
                  </li>
                </>
              )}
            </ul>
            <ul className="navbar-nav ms-auto mb-2 mb-lg-0 align-items-center gap-3">
              <li className={`nav-item ${styles.socials}`}>
                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                  <FaFacebook />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
                  <FaTwitter />
                </a>
                <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <FaInstagram />
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <FaLinkedin />
                </a>
              </li>
              {user?.user && (
                <li className="nav-item">
                  <NavLink className={`nav-link ${styles.cartButton}`} to="/cart" data-cart-items={cart?.cart?.numOfCartItems || 0} aria-label="Shopping Cart">
                    <AiOutlineShoppingCart />
                  </NavLink>
                </li>
              )}
              <li className="nav-item">
                {user?.user ? (
                  <Button handleClick={handleLogout} moreStyles={{ padding: "0.4rem 0.75rem" }}>
                    <BiLogOutCircle /> Logout
                  </Button>
                ) : (
                  <Button type="link" to="/login" moreStyles={{ padding: "0.4rem 0.75rem" }}>
                    <BiLogInCircle /> Login
                  </Button>
                )}
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </header>
  );
}

export default Navbar;
