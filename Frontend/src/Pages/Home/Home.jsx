// import React from "react";
// import styles from "./Home.module.css";

// export default function Home() {
//   return (
//     <div className="home">

//       {/* 🔵 Navbar */}
//       <div className="navbar">
//         <div className="logo">ShopEasy</div>

//         <input
//           type="text"
//           placeholder="Search for Products, Brands and More"
//           className="search"
//         />

//         <div className="nav-links">
//           <span>Login</span>
//           <span>More</span>
//           <span>Cart 🛒</span>
//         </div>
//       </div>

//       {/* 🟡 Categories */}
//       <div className="categories">
//         {["For You", "Fashion", "Mobiles", "Electronics", "Home", "Appliances"].map((item) => (
//           <div key={item} className="category">
//             <img
//               src="https://via.placeholder.com/50"
//               alt=""
//             />
//             <p>{item}</p>
//           </div>
//         ))}
//       </div>

//       {/* 🎯 Banner Section */}
//       <div className="banner">
//         <div className="banner-left">
//           <h2>Samsung Galaxy</h2>
//           <p>Up to 30% Off</p>
//         </div>

//         <div className="banner-center">
//           <h2>Kids Tricycle</h2>
//           <p>Up to 70% Off</p>
//         </div>

//         <div className="banner-right">
//           <h2>Realme P4 Lite</h2>
//           <p>From ₹11,999</p>
//         </div>
//       </div>

//       {/* 🛍️ Product Section */}
//       <div className="products">
//         {[1,2,3,4].map((item) => (
//           <div className="product-card" key={item}>
//             <img src="https://via.placeholder.com/150" alt="" />
//             <h4>Product Name</h4>
//             <p>₹2,999</p>
//           </div>
//         ))}
//       </div>

//     </div>
//   );
// }
import React from "react";
import styles from "./Home.module.css";

const categories = [
  { name: "Mobiles", img: "https://via.placeholder.com/80" },
  { name: "Fashion", img: "https://via.placeholder.com/80" },
  { name: "Electronics", img: "https://via.placeholder.com/80" },
  { name: "Appliances", img: "https://via.placeholder.com/80" },
  { name: "Grocery", img: "https://via.placeholder.com/80" },
];

const products = [
  {
    id: 1,
    title: "iPhone 14",
    price: "₹69,999",
    img: "https://via.placeholder.com/150",
  },
  {
    id: 2,
    title: "Smart Watch",
    price: "₹2,999",
    img: "https://via.placeholder.com/150",
  },
  {
    id: 3,
    title: "Headphones",
    price: "₹1,999",
    img: "https://via.placeholder.com/150",
  },
  {
    id: 4,
    title: "Laptop",
    price: "₹55,000",
    img: "https://via.placeholder.com/150",
  },
];

export default function Home() {
  return (
    <div className={styles.container}>
      
      {/* Categories */}
      <div className={styles.categories}>
        {categories.map((cat, index) => (
          <div key={index} className={styles.category}>
            <img src={cat.img} alt={cat.name} />
            <p>{cat.name}</p>
          </div>
        ))}
      </div>

      {/* Banner */}
      <div className={styles.banner}>
        <img
          src="https://via.placeholder.com/1000x300"
          alt="banner"
        />
      </div>

      {/* Product Section */}
      <div className={styles.section}>
        <h2>Best Deals</h2>

        <div className={styles.products}>
          {products.map((item) => (
            <div key={item.id} className={styles.card}>
              
              <img src={item.img} alt={item.title} />

              <h4>{item.title}</h4>

              <p className={styles.price}>{item.price}</p>

              <button className={styles.btn}>
                View Product
              </button>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
}