// import React from "react";
// import { Routes, Route, BrowserRouter } from "react-router-dom";
// import AppRoutes from "./routes/AppRoutes";
// import Navbar from "./components/Navbar/Navbar";
// import Footer from "./components/Footer/Footer";

// function App() {
//   return (
//     <>
//       {/* <Navbar /> */}
//       <div>Hello</div>

//       <BrowserRouter>
//       <Navbar/>
//       <Routes>
//         <Route path="/dashboard/*" element={<AppRoutes />} />
//       </Routes>
//       <Footer/>
//       </BrowserRouter>

//     </>
//   );
// }

// export default App;
import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import AppRoutes from "./routes/AppRoutes";
import Navbar from "./components/Navbar/Navbar";
import Footer from "./components/Footer/Footer";
// import ProductCard from "./components/ProductCard/ProductCard";

function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        {/* ✅ FIX: use root path instead of /dashboard */}
        <Route path="/*" element={<AppRoutes />} />
      </Routes>

      <Footer />

    </BrowserRouter>
  );
}

export default App;

