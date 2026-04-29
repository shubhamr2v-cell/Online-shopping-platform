import styles from "./Footer.module.css";
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className={styles.footer}>  
      <div className={styles.container}>
        
        {/* Logo / About */}
        <div className={styles.section}>
          <h2 className={styles.logo}>QuickCart</h2>
          <p>Your one-stop online shopping destination.</p>
        </div>

        {/* Quick Links */}
        <div className={styles.section}>
          <h3>Quick Links</h3>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">Products</Link></li>
            <li><Link to="/cart">Cart</Link></li>
          </ul>
        </div>

        {/* Account */}
        <div className={styles.section}>
          <h3>Account</h3>
          <ul>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
            <li><Link to="/orders">Orders</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className={styles.section}>
          <h3>Contact</h3>
          <p>Email: support@QuickCart.com</p>
          <p>Phone: +91 98765 43210</p>
        </div>

      </div>

      {/* Bottom */}
      <div className={styles.bottom}>
        <p>© {new Date().getFullYear()} QuickCart. All rights reserved.</p>
      </div>
    </footer>
  );
}