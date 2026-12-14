import React from "react";
import "./CartItem.css";

// Una línea del carrito. Recibe el libro y las acciones por props,
// así no necesita saber nada del contexto.
export default function CartItem({ item, onDecrease, onRemove }) {
    return (
        <li className="cart-item">
            <img
                src={item.image || "/unir.png"}
                alt=""
                className="cart-item-image"
                onError={(e) => {
                    e.target.src = "/unir.png";
                }}
            />

            <div className="cart-item-info">
                <p className="cart-item-title">{item.title}</p>
                {item.author && <p className="cart-item-author">{item.author}</p>}
                <p className="cart-item-price">
                    {item.quantity} × €{item.price.toFixed(2)}
                </p>
            </div>

            <div className="cart-item-actions">
                <strong>€{(item.price * item.quantity).toFixed(2)}</strong>
                <div className="cart-item-buttons">
                    {item.quantity > 1 && (
                        <button
                            type="button"
                            className="cart-item-minus"
                            onClick={onDecrease}
                            aria-label={`Quitar una unidad de ${item.title}`}
                        >
                            −
                        </button>
                    )}
                    <button
                        type="button"
                        className="cart-item-remove"
                        onClick={onRemove}
                        aria-label={`Eliminar ${item.title} del carrito`}
                    >
                        Eliminar
                    </button>
                </div>
            </div>
        </li>
    );
}
