// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import ProductCard from "./ProductCard";
// import "./SearchPage.css";

// function SearchPage() {
//   const [products, setProducts] = useState([]);        // All products
//   const [searchTerm, setSearchTerm] = useState("");    // Input text
//   const [filtered, setFiltered] = useState([]);        // Filtered products

//   // 1️⃣ Fetch data from JSON server
//   useEffect(() => {
//     axios
//       .get("http://localhost:5001/Products")
//       .then((res) => {
//         setProducts(res.data);
//         setFiltered(res.data); // Initially show all
//       })
//       .catch((err) => console.error("Error fetching data:", err));
//   }, []);

//   // 2️⃣ Filter when searchTerm changes
//   useEffect(() => {
//     const result = products.filter((item) =>
//       item.name.toLowerCase().includes(searchTerm.toLowerCase())
//     );
//     setFiltered(result);
//   }, [searchTerm, products]);

//   // 3️⃣ UI
//   return (
//     <div className="search-container">
//       <input
//         type="text"
//         placeholder="Search products..."
//         value={searchTerm}
//         onChange={(e) => setSearchTerm(e.target.value)}
//       />

//       <div className="card-container">
//         {filtered.length > 0 ? (
//           filtered.map((p) => <ProductCard key={p.id} product={p} />)
//         ) : (
//           <p>No matching products found.</p>
//         )}
//       </div>
//     </div>
//   );
// }

// export default SearchPage;



import React, { useState, useEffect } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";
import Navbar from "./Navbar";
import "./SearchPage.css";

function SearchPage() {
  const [products, setProducts] = useState([]);       
  const [searchTerm, setSearchTerm] = useState("");
  const [filtered, setFiltered] = useState([]);

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProducts(res.data);
        setFiltered(res.data);
      })
      .catch((err) => console.error("Error fetching data:", err));
  }, []);

  useEffect(() => {
    const result = products.filter((item) => item.title &&
      // item.name.toLowerCase().includes(searchTerm.toLowerCase())
      item.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFiltered(result);
  }, [searchTerm, products]);

  return (
    <>
      <Navbar />
      <div className="main-page">
        <input
          type="text"
          className="search-input"
          placeholder="Search products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />

        <div className="product-grid">
          {filtered.length > 0 ? (
            filtered.map((p) => <ProductCard key={p.id} product={p} />)
          ) : (
            <p>No matching products found.</p>
          )}
        </div>
      </div>
    </>
  );
}

export default SearchPage;
