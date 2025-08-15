// src/pages/Categories.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Categories() {
  const [categories, setCategories] = useState([]);

  async function getCategories() {
    try {
      const { data } = await axios.get(
        "https://ecommerce.routemisr.com/api/v1/categories"
      );
      setCategories(data.data);
    } catch (error) {
      console.error("خطأ في تحميل الكاتيجوريز:", error);
    }
  }

  useEffect(() => {
    getCategories();
  }, []);

  return (
    <div className="container py-5">
      <h2 className="text-center mb-4">All Categories</h2>
      <div className="row g-4">
        {categories.map((category) => (
          <div key={category._id} className="col-md-4">
            <Link
              to={`/category/${category._id}`}
              className="text-decoration-none text-dark"
            >
              <div className="card h-100 shadow-sm border-0 text-center">
                <img
                  src={category.image}
                  className="card-img-top p-3"
                  alt={category.name}
                  style={{ height: "250px", objectFit: "contain" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{category.name}</h5>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
