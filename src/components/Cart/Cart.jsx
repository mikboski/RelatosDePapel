import React, { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";
import { useCart } from "../../hooks/useCart";
import CartItem from "../CartItem/CartItem.jsx";

// Carrito desplegable (panel lateral).
// Trae su propio botón flotante 🛒, así que solo aparece en las vistas donde
// se renderiza <Cart />: la página principal y la vista de libro.
export default function Cart() {
    const {
        items,
        totalItems,
        totalPrice,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        isCartOpen,
        closeCart,
        toggleCart,
    } = useCart();
    const navigate = useNavigate();

    // Cerrar con la tecla Escape mientras el panel está abierto.
    // La función de limpieza quita el listener al cerrar o desmontar.
    useEffect(() => {
        if (!isCartOpen) return;
        const handleKeyDown = (e) => {
            if (e.key === "Escape") closeCart();
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [isCartOpen, closeCart]);

    // Al salir de la vista (desmontaje), el carrito queda cerrado
    useEffect(() => {
        return () => closeCart();
    }, [closeCart]);

    const handleCheckout = () => {
        closeCart();
        navigate("/checkout");
    };

    return (
        <>
            {/* Botón flotante para abrir el carrito */}
            <button
                type="button"
                className="cart-toggle"
                onClick={toggleCart}
                aria-label={`Abrir carrito (${totalItems} libros)`}
            >
                <span aria-hidden="true">🛒</span>
                {totalItems > 0 && (
                    <span key={totalItems} className="cart-toggle-badge">
                        {totalItems}
                    </span>
                )}
            </button>

            {/* Fondo oscuro: al pulsarlo se cierra el carrito */}
            <div
                className={`cart-overlay${isCartOpen ? " visible" : ""}`}
                onClick={closeCart}
                aria-hidden="true"
            />

            <aside
                className={`cart${isCartOpen ? " open" : ""}`}
                aria-label="Carrito de la compra"
                aria-hidden={!isCartOpen}
                inert={!isCartOpen}
            >
                <header className="cart-header">
                    <h2>
                        Tu carrito <span className="cart-count">({totalItems})</span>
                    </h2>
                    <button
                        type="button"
                        className="cart-close"
                        onClick={closeCart}
                        aria-label="Cerrar carrito"
                    >
                        ✕
                    </button>
                </header>

                {items.length === 0 ? (
                    <div className="cart-empty">
                        <span className="cart-empty-icon" aria-hidden="true">🛒</span>
                        <h3>Tu carrito está vacío</h3>
                        <p>Entra en un libro y pulsa «Añadir al carrito».</p>
                    </div>
                ) : (
                    <>
                        <ul className="cart-list">
                            {items.map((item) => (
                                <CartItem
                                    key={item.id}
                                    item={item}
                                    onDecrease={() => decreaseQuantity(item.id)}
                                    onRemove={() => removeFromCart(item.id)}
                                />
                            ))}
                        </ul>

                        <footer className="cart-footer">
                            <div className="cart-total">
                                <span>Total</span>
                                <strong>€{totalPrice.toFixed(2)}</strong>
                            </div>
                            <button
                                type="button"
                                className="btn btn-primary cart-checkout-btn"
                                onClick={handleCheckout}
                            >
                                Proceder al checkout
                            </button>
                            <button
                                type="button"
                                className="cart-clear-btn"
                                onClick={clearCart}
                            >
                                Vaciar carrito
                            </button>
                        </footer>
                    </>
                )}
            </aside>
        </>
    );
}
