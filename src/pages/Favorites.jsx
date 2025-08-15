import React from "react";
import { useWishlist } from "../context/WishlistContext";
import ProductCard from "../components/ProductCard";

export default function Favorites() {
  const { wishlistItems, loading } = useWishlist();

  if (loading) {
    return (
      <div className="container text-center mt-5">
        <h4>جارٍ تحميل المفضلة...</h4>
      </div>
    );
  }

  if (wishlistItems.length === 0) {
    return (
      <div className="container text-center mt-5">
        <h4>لا توجد منتجات في المفضلة</h4>
      </div>
    );
  }

  return (
    <div className="container mt-4">
      <h2 className="mb-4">المفضلة</h2>
      <div className="row g-3">
        {wishlistItems.map((product) => (
          <div key={product._id} className="col-md-3">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </div>
  );
}
