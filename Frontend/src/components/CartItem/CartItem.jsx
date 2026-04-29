import React from "react";
import styles from "./CartItem.module.css";

export default function CartItem({ item, increaseQty, decreaseQty, removeItem }) {
  return (
    <div className={styles.card}>
      
      {/* Product Image */}
      <img src={item.image} alt={item.title} />

      {/* Product Details */}
      <div className={styles.details}>
        <h4>{item.title}</h4>

        <p className={styles.price}>₹{item.price}</p>

        {/* Quantity Controls */}
        <div className={styles.qty}>
          <button onClick={() => decreaseQty(item.id)}>-</button>
          <span>{item.qty}</span>
          <button onClick={() => increaseQty(item.id)}>+</button>
        </div>

        {/* Remove Button */}
        <button
          className={styles.remove}
          onClick={() => removeItem(item.id)}
        >
          Remove
        </button>
      </div>

    </div>
  );
}