
import styles from "./Navbar.module.css";
import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <div className={styles.navbar}>
      
      {/* Logo */}
      <Link to="/" className={styles.logo}>
        QuickCart
      </Link>

      {/* Search */}
      <div className={styles.searchBox}>
        <input
          type="text"
          placeholder="Search for products, brands and more"
          className={styles.searchInput}
        />
        <button className={styles.searchBtn}>
          🔍
        </button>
      </div>

      {/* Menu */}
      <div className={styles.menu}>
        <Link to="/login" className={styles.loginBtn}>
          Login
        </Link>

        <Link to="/seller" className={styles.menuItem}>
          Become a Seller
        </Link>

        <Link to="/more" className={styles.menuItem}>
          More
        </Link>

        <Link to="/cart" className={styles.menuItem}>
          Cart 🛒
        </Link>
      </div>

    </div>
  );
}