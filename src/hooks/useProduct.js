import { useState, useEffect } from "react";
import { mockProductDetails } from "../utils/mockProductDetails";

export function useProduct(productId) {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!productId) {
      setLoading(false);
      setError("ID de libro no válido");
      return;
    }

    const fetchProduct = async () => {
      setLoading(true);
      setProduct(null);
      setError("");

      try {
        // Simular petición HTTP que siempre falla
        const response = await fetch(`http://localhost:8080/api/v1/supplies/${productId}`);

        if (!response.ok) {
          throw new Error('Error al cargar el libro del servidor');
        }

        const data = await response.json();
        setProduct(data);
        setLoading(false);
      } catch (err) {
        console.log("Error en petición HTTP:", err.message);
        console.log("Cargando datos de respaldo para el libro con ID:", productId);

        // Cargar datos de respaldo con un pequeño delay para simular carga
        setTimeout(() => {
          const productData = mockProductDetails[productId];
          if (productData) {
            setProduct(productData);
            {/*setError("Datos cargados desde caché local");*/}
          } else {
            setProduct(null);
            setError("Libro no encontrado");
          }
          setLoading(false);
        }, 800);
      }
    };

    fetchProduct();
  }, [productId]); // Se ejecuta cuando cambia el productId

  return {
    product,
    loading,
    error
  };
}
