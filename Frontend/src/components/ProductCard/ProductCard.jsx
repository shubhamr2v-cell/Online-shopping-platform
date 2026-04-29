import styles from "./ProductCard.module.css";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className={styles.card}>
      
      {/* Image */}
      <Link to={`/product/${product._id}`}>
        <img
          src={product.image}
          alt={product.name}
          className={styles.image}
        />
      </Link>

      {/* Info */}
      <div className={styles.info}>
        <h3 className={styles.name}>{product.name}</h3>
        
        <p className={styles.category}>{product.category}</p>

        <p className={styles.price}>₹{product.price}</p>

        {/* Button */}
        <button className={styles.button}>
          Add to Cart
        </button>
      </div>
    </div>
  );
}