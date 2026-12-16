import React, { useState } from "react";
import { useParams, Link } from "react-router-dom";
import "./ProductDetail.css";
import { useProduct } from "../../hooks/useProduct";
import { useCart } from "../../hooks/useCart";
import Cart from "../Cart/Cart.jsx";

const imageLabels = {
  "/portada.jpg": "Portada",
  "/pag1.jpg": "Página interior 1",
  "/pag2.jpg": "Página interior 2",
  "/contraportada.jpg": "Contraportada",
};

function BookGallery({ product }) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const { images, name } = product;
  const label = (index) => imageLabels[images[index]] ?? `Imagen ${index + 1}`;

  return (
    <div className="product-images">
      <div className="main-image">
        <img
          src={images[selectedIndex]}
          alt={`${label(selectedIndex)} de ${name}`}
          onError={(e) => {
            e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300'%3E%3Crect width='400' height='300' fill='%23f0f0f0'/%3E%3Ctext x='200' y='150' text-anchor='middle' fill='%23999' font-family='Arial' font-size='16'%3EImagen del libro%3C/text%3E%3C/svg%3E";
          }}
        />
      </div>
      {images.length > 1 && (
        <div className="thumbnail-images" role="group" aria-label="Imágenes del libro">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              className="thumbnail"
              aria-label={label(index)}
              aria-pressed={selectedIndex === index}
              onClick={() => setSelectedIndex(index)}
            >
              <img
                src={image}
                alt=""
                onError={(e) => {
                  e.target.src = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='100' height='75' viewBox='0 0 100 75'%3E%3Crect width='100' height='75' fill='%23f0f0f0'/%3E%3Ctext x='50' y='40' text-anchor='middle' fill='%23999' font-family='Arial' font-size='10'%3EImg%3C/text%3E%3C/svg%3E";
                }}
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

function stockMessage(availableStock) {
  if (availableStock === 0) return "Todas las unidades en el carrito";
  if (availableStock === 1) return "1 unidad disponible";
  return `${availableStock} unidades disponibles`;
}

export default function ProductDetail() {
  const { productId } = useParams();
  const { product, loading, error } = useProduct(productId);
  const { addToCart, openCart, getAvailableStock } = useCart();
  const availableStock = product ? getAvailableStock(product) : 0;

  // Único sitio desde el que se puede añadir un libro al carrito
  const handleAddToCart = () => {
    addToCart(product);
    openCart();
  };

  if (loading) {
    return (
      <div className="product-detail">
        <div className="loading-container">
          <p className="loading-message">Cargando libro...</p>
        </div>
      </div>
    );
  }

  if (error && !product) {
    return (
      <div className="product-detail">
        <div className="error-container">
          <h2>Libro no encontrado</h2>
          <p>No se pudo encontrar el libro solicitado.</p>
          <Link to="/products" className="back-link">← Volver al catálogo</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="product-detail">
      <div className="breadcrumb">
        <Link to="/products" className="back-link">← Volver al catálogo</Link>
      </div>

      {error && <p className="fetch-error">{error}</p>}

      {product && (
        <div className="product-detail-content">
          <BookGallery key={product.id} product={product} />

          <div className="product-info">
            <div className="product-header">
              <h1 className="product-title">{product.name}</h1>
              <span className="product-category">{product.type}</span>
            </div>

            <p className="product-description">{product.description}</p>
            <p className="product-full-description">{product.fullDescription}</p>

            <div className="product-pricing">
              <span className="product-price">€{product.price}</span>
              <span className="product-stock" aria-live="polite">
                {product.stock > 0 ? (
                  stockMessage(availableStock)
                ) : (
                  <span className="out-of-stock">Sin stock</span>
                )}
              </span>
            </div>

            <div className="product-actions">
              <button
                className="add-to-cart-btn"
                onClick={handleAddToCart}
                disabled={availableStock === 0}
              >
                {product.stock === 0 ? "Sin stock" : "Añadir al carrito"}
              </button>
            </div>

            <div className="product-specifications">
              <h3>Ficha técnica</h3>
              <div className="specs-grid">
                {product.specifications.map((spec, index) => (
                  <div key={index} className="spec-item">
                    <span className="spec-label">{spec.specKey}:</span>
                    <span className="spec-value">{spec.specValue}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Carrito desplegable: visible en la vista de libro */}
      <Cart />
    </div>
  );
}
