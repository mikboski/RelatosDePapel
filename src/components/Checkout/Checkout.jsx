import React from 'react';
import { useNavigate, Link } from "react-router-dom";
import "./Checkout.css";
import { useCart } from "../../hooks/useCart";

export default function Chechkout() {
    const { items, totalItems, totalPrice, clearCart } = useCart();
    const navigate = useNavigate();

    //Orden que exige el enunciado de la actividad 1: alerta -> vaciar carrito -> Home
    const handlePay = () => {
        window.alert("¡Pedido realizado con correctamente!");
        clearCart();
        navigate("/");
    }

    if(items.length === 0){
        return (
            <div className="checkout">
                <h1>Checkout</h1>
                <p>Tu carrito está vacío.</p>
                <Link to="/products" className="btn btn-primary">Ver libros</Link>
            </div>
        );
    }

    return (
        <div className="checkout">
            <h1>Resumen del pedido</h1>
            <ul className="checkout-list">
                {items.map((item) => (
                    <li key={item.id} className="checkout-item">
                        {item.image && <img src={item.image} alt={item.title} />}
                        <div className="checkout-item-info">
                            <strong>{item.title}</strong>
                            {item.author && <span>{item.author}</span>}
                            <span>x{item.quantity} · €{item.price.toFixed(2)}</span>
                        </div>
                        <span className="checkout-item-total">
                            €{(item.price * item.quantity).toFixed(2)}
                        </span>
                    </li>
                ))}
            </ul>
            <div className="checkout-summary">
                <span>{totalItems} libros</span>
                <strong>Total: €{totalPrice.toFixed(2)}</strong>
            </div>
            <div className="checkout-actions">
                <Link to="/products">Seguir comprando</Link>
                <button type="button" className="btn btn-primary" onClick={handlePay}>
                    Pagar
                </button>
            </div>
        </div>
    );
}