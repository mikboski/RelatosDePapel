import React, { useContext } from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import { AuthContext } from "../../context/auth/AuthContext";

export default function Home() {
  const { isAuthenticated } = useContext(AuthContext);

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-contenido">
          <p className="hero-etiqueta">Librería online</p>
          <h1 className="hero-titulo">Relatos de papel</h1>
          <div className="hero-adorno" aria-hidden="true">
            <span />
            <span />
          </div>
          <p className="hero-texto">
            Historias para leer despacio. Encuentra tu próximo libro, guárdalo en el carrito y llévatelo a casa.
          </p>
          <div className="hero-botones">
            <Link to="/products" className="btn btn-primary">Ver catálogo</Link>
            {/* Si ya hay sesión, el segundo botón lleva al perfil en vez de al login */}
            {isAuthenticated ? (
              <Link to="/profile" className="btn btn-outline">Mi perfil</Link>
            ) : (
              <Link to="/login" className="btn btn-outline">Iniciar sesión</Link>
            )}
          </div>
        </div>
      </section>

      <section className="ventajas">
        <div className="ventajas-grid">
          {/* Tarjeta 1: catálogo */}
          <article className="ventaja">
            <span className="ventaja-icono">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v16H5.5C4.7 20 4 19.3 4 18.5z" />
                <path d="M20 5.5c0-.8-.7-1.5-1.5-1.5H13v16h5.5c.8 0 1.5-.7 1.5-1.5z" />
              </svg>
            </span>
            <h2 className="ventaja-titulo">Descubre libros</h2>
            <p className="ventaja-texto">Busca por título y pasea por el catálogo como en tu librería de siempre.</p>
          </article>

          {/* Tarjeta 2: carrito */}
          <article className="ventaja">
            <span className="ventaja-icono">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 8h14l-1.2 10.2a2 2 0 0 1-2 1.8H8.2a2 2 0 0 1-2-1.8z" />
                <path d="M9 8V6.5a3 3 0 0 1 6 0V8" />
              </svg>
            </span>
            <h2 className="ventaja-titulo">Llena tu carrito</h2>
            <p className="ventaja-texto">Añade libros desde su ficha y revisa tu carrito cuando quieras.</p>
          </article>

          {/* Tarjeta 3: compra */}
          <article className="ventaja">
            <span className="ventaja-icono">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 21c-4-3-7-6.5-7-10.5C5 7 7.5 4 12 3c4.5 1 7 4 7 7.5 0 4-3 7.5-7 10.5z" />
                <path d="M12 21V9" />
                <path d="M12 14l3-2.5" />
                <path d="M12 11.5l-2.5-2" />
              </svg>
            </span>
            <h2 className="ventaja-titulo">Compra tranquila</h2>
            <p className="ventaja-texto">Inicia sesión, revisa el resumen y finaliza tu pedido en un momento.</p>
          </article>
        </div>
      </section>
    </div>
  );
}