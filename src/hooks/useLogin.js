import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../context/auth/AuthContext";
import { mockUsers } from "../utils/mockUsers";

export function useLogin() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const login = async (username, password) => {
    setIsLoading(true);
    setError("");

    // Validación básica
    if (!username.trim() || !password.trim()) {
      setError("Usuario y contraseña son obligatorios");
      setIsLoading(false);
      return { success: false };
    }

    try {
      // Simular petición HTTP
      await new Promise(resolve => setTimeout(resolve, 1000));

      // Buscar usuario en datos mock
      const user = mockUsers.find(
        u => u.username === username && u.password === password
      );

      if (user) {
        // Login exitoso
        const { password: _password, ...userWithoutPassword } = user; // Excluir la contraseña
        setUser(userWithoutPassword);
        console.log("Login exitoso para:", user.profile.name);
        setIsLoading(false);
        return { success: true };
      } else {
        setError("Credenciales incorrectas");
        setIsLoading(false);
        return { success: false };
      }
    } catch (err) {
      setError("Error en el servidor. Inténtalo de nuevo.");
      setIsLoading(false);
      return { success: false };
    }
  };

  const logout = () => {
    setTimeout(() => {
      setUser(null);
      navigate("/");
    }, 1000)
  };

  return {
    login,
    logout,
    isLoading,
    error,
    clearError: () => setError("")
  };
}
