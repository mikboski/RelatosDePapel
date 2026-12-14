import { useContext } from "react";
import { CartContext } from "../context/cart/CartContext";

// Custom hook para usar el carrito desde cualquier componente:
//   const { items, addToCart, totalPrice } = useCart();
// Si alguien lo usa fuera de <CartProvider>, avisa con un error claro
// en lugar de fallar más adelante con un «undefined».
export function useCart() {
    const context = useContext(CartContext);
    if (!context) {
        throw new Error("useCart debe usarse dentro de <CartProvider>");
    }
    return context;
}
