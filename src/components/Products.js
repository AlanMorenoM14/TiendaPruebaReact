import React, { useState } from "react";
import products from "../data/products";
import ProductCard from "./ProductCard";

const categories = [
  { key: "all", label: "TODOS" },
  { key: "oversized", label: "OVERSIZED" },
  { key: "stringer", label: "STRINGER" },
  { key: "muscle", label: "MUSCLE TEE" },
  { key: "compression", label: "COMPRESIÓN" },
  { key: "graphic", label: "GRÁFICOS" },
  { key: "tank", label: "TANK TOP" },
  { key: "long-sleeve", label: "MANGA LARGA" },
  { key: "drop-cut", label: "DROP CUT" },
];

function Products() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filtered =
    activeFilter === "all"
      ? products
      : products.filter((p) => p.category === activeFilter);

  return (
    <section className="products" id="products">
      <div className="section-container">
        <p className="section-subtitle">NUESTRA COLECCIÓN</p>
        <h2 className="section-title">
          CAMISETAS QUE <span className="accent">IMPONEN</span>
        </h2>

        <div className="products__filters">
          {categories.map((cat) => (
            <button
              key={cat.key}
              className={`products__filter ${activeFilter === cat.key ? "active" : ""}`}
              onClick={() => setActiveFilter(cat.key)}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="products__grid">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="products__empty">No hay productos en esta categoría aún.</p>
        )}
      </div>
    </section>
  );
}

export default Products;

