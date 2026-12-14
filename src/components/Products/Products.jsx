import React, {useContext, useState} from "react";
import "./Products.css";
import {GlobalContext} from "../../context/global/GlobalContext";
import { useProducts } from "../../hooks/useProducts";
import { Link } from "react-router-dom";
import Cart from "../Cart/Cart.jsx";

export default function Products() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState("");
    const { darkMode } = useContext(GlobalContext);

    // Custom hook que maneja toda la lógica de productos
    const { products, loading, error: fetchError } = useProducts();

    function validateEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function handleChange(e) {
        const value = e.target.value;
        setEmail(value);
        if (value === "" || validateEmail(value)) {
            setError("");
        } else {
            setError("Introduce un correo electrónico válido.");
        }
    }

    function handleSubmit(e) {
        e.preventDefault();
        if (validateEmail(email)) {
            console.log("Correo enviado:", email);
            setEmail("");
            setError("");
        } else {
            setError("Introduce un correo electrónico válido.");
            alert("El correo no es válido");
        }
    }

    // Búsqueda de elementos
    const [searchTerm, setSearchTerm] = useState("");

    // Paginado
    const [currentPage, setCurrentPage] = useState(1);

    const productsPerPage = 10;

    // Filtrar productos por nombre o ID
    const filteredProducts = products.filter(product => {
        const search = searchTerm.toLowerCase().trim();

        return (
            product.name.toLowerCase().includes(search) // Solo filtramos por el título, por ahora
        );
    });

    // Calcular páginas según los productos filtrados
    const totalPages = Math.ceil(
        filteredProducts.length / productsPerPage
    );

    // Calcular índices
    const indexOfLastProduct = currentPage * productsPerPage;
    const indexOfFirstProduct = indexOfLastProduct - productsPerPage;

    // Mostrar únicamente los productos filtrados de la página actual
    const currentProducts = filteredProducts.slice(
        indexOfFirstProduct,
        indexOfLastProduct
    );

    // Cambiar de página
    const paginate = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
        setCurrentPage(pageNumber);
    }
    };

    // Actualizar búsqueda y volver a la primera página
    const handleSearch = (event) => {
    setSearchTerm(event.target.value);
    setCurrentPage(1);
    };

    return (
        <div className="products">

            {/* Sección de productos */}
            <section className="products-section">

            <h2>Productos Disponibles</h2>

            {/* Barra de búsqueda */}
            <div className="products-search">

            <input
                type="search"
                placeholder="Buscar por título del libro..."
                value={searchTerm}
                onChange={handleSearch}
                className="products-search-input"
                aria-label="Buscar productos"
            />

            {searchTerm && (
                <button
                type="button"
                className="clear-search-btn"
                onClick={() => {
                    setSearchTerm("");
                    setCurrentPage(1);
                }}
                >
                Limpiar
                </button>
            )}

            </div>

            {loading && (
                <p className="loading-message">
                Cargando productos...
                </p>
            )}

            {fetchError && (
                <p className="fetch-error">
                {fetchError}
                </p>
            )}

            {!loading && !fetchError && filteredProducts.length === 0 && (
                <p className="no-products-message">
                    {searchTerm.trim()
                    ? `No se encontraron productos para "${searchTerm}".`
                    : "No hay productos disponibles."}
                </p>
            )}

            {!loading && !fetchError && filteredProducts.length > 0 && (
                <>
                <div className="products-grid">

                    {currentProducts.map(product => (

                    <div key={product.id} className="product-card">

                        <div className="product-header">
                        <h3 className="product-name">
                            {product.name}
                        </h3>

                        <span className="product-type">
                            {product.type}
                        </span>
                        </div>

                        <img
                        src={product.images?.[0] || "/unir.png"}
                        alt={product.name}
                        className="product-image"
                        />

                        <p className="product-description">
                        {product.description}
                        </p>

                        <div className="product-footer">
                        <span className="product-price">
                            €{product.price}
                        </span>

                        <span className="product-stock">
                            Stock: {product.stock}
                        </span>
                        </div>

                        <div className="product-actions">
                        <Link
                            to={`/products/${product.id}`}
                            className="view-detail-btn"
                        >
                            Ver detalles
                        </Link>
                        </div>

                    </div>

                    ))}

                </div>

                {/* Paginación */}
                {totalPages > 1 && (
                    <div className="pagination">

                    <button
                        onClick={() => paginate(currentPage - 1)}
                        disabled={currentPage === 1}
                        className="pagination-btn"
                    >
                        Anterior
                    </button>

                    {Array.from(
                        {
                            length: Math.min(5, totalPages)
                        },
                        (_, index) => {

                            const startPage = Math.max(
                            1,
                            Math.min(currentPage - 2, totalPages - 4)
                            );

                            return startPage + index;
                        }
                        ).map(number => (

                        <button
                        key={number}
                        onClick={() => paginate(number)}
                        className={`pagination-btn ${
                            currentPage === number ? "active" : ""
                        }`}
                        aria-label={`Ir a la página ${number}`}
                        aria-current={
                            currentPage === number ? "page" : undefined
                        }
                        >
                        {number}
                        </button>

                    ))}

                    <button
                        onClick={() => paginate(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className="pagination-btn"
                    >
                        Siguiente
                    </button>

                    </div>
                )}

                {/* Información de paginación */}
                <p className="pagination-info">
                    Página {currentPage} de {totalPages}
                </p>

                </>
            )}

            </section>

            {/* Formulario de newsletter */}
            <section className="newsletter-section">

            <h2>Newsletter</h2>

            <form
                className="newsletter-form"
                onSubmit={handleSubmit}
                autoComplete="off"
            >

                <label htmlFor="newsletter-email">
                Suscríbete a la newsletter:
                </label>

                <input
                id="newsletter-email"
                type="email"
                placeholder="Tu correo electrónico"
                value={email}
                onChange={handleChange}
                />

                <button type="submit">
                Enviar
                </button>

                <p className="newsletter-error">
                {error}
                </p>

            </form>

            </section>

            {/* Carrito desplegable: visible en el catálogo */}
            <Cart />

        </div>
    );
}
