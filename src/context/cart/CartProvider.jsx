import React, { useCallback, useEffect, useState } from "react";
import { CartContext } from "./CartContext";

// Clave con la que guardamos el carrito en el navegador
const STORAGE_KEY = "relatos-de-papel-cart";

// Lee el carrito guardado para no perderlo al recargar la página (F5)
const loadCart = () => {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        return saved ? JSON.parse(saved) : [];
    } catch {
        return [];
    }
};

// Guardamos solo lo que el carrito necesita mostrar (no el libro entero).
// Acepta tanto `title` como `name`, para funcionar con los datos actuales
// (mockProducts usa `name`) y con los de libros que añada el equipo.
const toCartItem = (book) => ({
    id: book.id,
    title: book.title ?? book.name,
    author: book.author ?? "",
    price: Number(book.price),
    image: book.images?.[0] ?? book.image ?? null,
    quantity: 1,
});

export const CartProvider = ({ children }) => {
    // Al inicio, el carrito es el que hubiera guardado (o vacío)
    const [items, setItems] = useState(loadCart);
    // Controla si el panel desplegable del carrito está abierto
    const [isCartOpen, setIsCartOpen] = useState(false);

    // Cada vez que cambia el carrito, lo guardamos en localStorage
    useEffect(() => {
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch {
            // Si el navegador no permite guardar, el carrito vive solo en memoria
        }
    }, [items]);

    // Añadir: si el libro ya está, se suma una unidad; si no, se añade
    const addToCart = (book) => {
        setItems((current) => {
            const existing = current.find((item) => item.id === book.id);
            if (existing) {
                return current.map((item) =>
                    item.id === book.id
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...current, toCartItem(book)];
        });
    };

    // Quitar una unidad; si llega a 0, el libro desaparece del carrito
    const decreaseQuantity = (bookId) => {
        setItems((current) =>
            current
                .map((item) =>
                    item.id === bookId
                        ? { ...item, quantity: item.quantity - 1 }
                        : item
                )
                .filter((item) => item.quantity > 0)
        );
    };

    // Eliminar el libro del carrito por completo
    const removeFromCart = (bookId) => {
        setItems((current) => current.filter((item) => item.id !== bookId));
    };

    // Vaciar el carrito (lo usará el checkout tras el pago)
    const clearCart = () => setItems([]);

    // Abrir/cerrar el panel. useCallback las mantiene estables entre
    // renderizados porque el componente Cart las usa dentro de useEffect.
    const openCart = useCallback(() => setIsCartOpen(true), []);
    const closeCart = useCallback(() => setIsCartOpen(false), []);
    const toggleCart = useCallback(() => setIsCartOpen((open) => !open), []);

    // Totales: se CALCULAN a partir de items, no se guardan en otro estado,
    // así nunca pueden quedar desincronizados
    const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
    const totalPrice = items.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    return (
        <CartContext.Provider
            value={{
                items,
                totalItems,
                totalPrice,
                addToCart,
                decreaseQuantity,
                removeFromCart,
                clearCart,
                isCartOpen,
                openCart,
                closeCart,
                toggleCart,
            }}
        >
            {children}
        </CartContext.Provider>
    );
};
