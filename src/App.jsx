// // import { useState } from 'react'
// // import reactLogo from './assets/react.svg'
// // import viteLogo from '/vite.svg'
// // import './App.css'

// // function App() {
// //   const [count, setCount] = useState(0)

// //   return (
// //     <>
// //       <div>
// //         <a href="https://vite.dev" target="_blank">
// //           <img src={viteLogo} className="logo" alt="Vite logo" />
// //         </a>
// //         <a href="https://react.dev" target="_blank">
// //           <img src={reactLogo} className="logo react" alt="React logo" />
// //         </a>
// //       </div>
// //       <h1>Vite + React</h1>
// //       <div className="card">
// //         <button onClick={() => setCount((count) => count + 1)}>
// //           count is {count}
// //         </button>
// //         <p>
// //           Edit <code>src/App.jsx</code> and save to test HMR
// //         </p>
// //       </div>
// //       <p className="read-the-docs">
// //         Click on the Vite and React logos to learn more
// //       </p>
// //     </>
// //   )
// // }

// // // import { BrowserRouter, Routes, Route } from "react-router-dom";
// // // import Home from "./pages/Home";
// // // import ProductDetail from "./pages/ProductDetail";
// // // import Cart from "./pages/Cart";
// // // import Login from "./pages/Login";
// // // import Navbar from "./components/Navbar";
// // // import { CartProvider } from "./context/CartContext";

// // // export default function App() {
// // //   return (
// // //     <CartProvider>
// // //       <BrowserRouter>
// // //         <Navbar />
// // //         <Routes>
// // //           <Route path="/" element={<Home />} />
// // //           <Route path="/product/:id" element={<ProductDetail />} />
// // //           <Route path="/cart" element={<Cart />} />
// // //           <Route path="/login" element={<Login />} />
// // //         </Routes>
// // //       </BrowserRouter>
// // //     </CartProvider>
// // //   );
// // // }
// // import { BrowserRouter, Routes, Route } from "react-router-dom";
// // import Home from "./pages/Home";
// // import ProductDetail from "./pages/ProductDetail";
// // import Cart from "./pages/Cart";
// // import Login from "./pages/Login";
// // import Navbar from "./components/Navbar";
// // import { CartProvider } from "./context/CartContext";

// // export default function App() {
// //   return (
// //     <CartProvider>
// //       <BrowserRouter>
// //         <Navbar />
// //         <Routes>
// //           <Route path="/" element={<Home />} />
// //           <Route path="/product/:id" element={<ProductDetail />} />
// //           <Route path="/cart" element={<Cart />} />
// //           <Route path="/login" element={<Login />} />
// //         </Routes>
// //       </BrowserRouter>
// //     </CartProvider>
// //   );
// // }



// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import ProductDetail from "./pages/ProductDetail";
// import Cart from "./pages/Cart";
// import Login from "./pages/Login";
// import Navbar from "./components/Navbar";
// import { CartProvider } from "./context/CartContext";
// // import ProductDetail from "./pages/product-detail";
// export default function App() {
//   return (
//     <CartProvider>
//       <BrowserRouter>
//         <Navbar />
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/product/:id" element={<ProductDetail />} />
//           <Route path="/cart" element={<Cart />} />
//           <Route path="/login" element={<Login />} />
//         </Routes>
//       </BrowserRouter>
//     </CartProvider>
//   );
// }


import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProductDetail from "./pages/ProductDetail";
import Cart from "./pages/Cart";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Favorites from "./pages/Favorites";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import { CartProvider } from "./context/CartContext";
import { FavoritesProvider } from "./context/FavoritesContext";

export default function App() {
  return (
    <FavoritesProvider>
      <CartProvider>
        <BrowserRouter>
          <Header />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/favorites" element={<Favorites />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/orders" element={<Orders />} />
          </Routes>
          <Footer />
        </BrowserRouter>
      </CartProvider>
    </FavoritesProvider>
  );
}
