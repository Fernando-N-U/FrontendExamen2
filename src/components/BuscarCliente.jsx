import { useState } from "react";
import "../App.css";

export default function BuscarCliente({ onClienteEncontrado }) {
  const [numero, setNumero] = useState("");
  const [error, setError] = useState("");

  const buscar = async () => {
    setError("");

    if (numero.length !== 8 && numero.length !== 11) {
      setError("Debe ser DNI (8 dígitos) o RUC (11 dígitos).");
      return;
    }

    try {
      const res = await fetch(`https://examen2-backend-cvfgh2hsb5dfeacw.chilecentral-01.azurewebsites.net//api/buscar/${numero}`);
      const data = await res.json();

      if (data.error) {
        setError(data.error);
        return;
      }

      onClienteEncontrado(data);
    } catch (err) {
      setError("No se pudo conectar al servidor.");
    }
  };

  return (
    <div style={{ marginBottom: "20px" }}>
      <h2>Buscar Cliente</h2>

      <input
        type="text"
        value={numero}
        onChange={(e) => setNumero(e.target.value)}
        placeholder="Ingresa DNI o RUC"
        maxLength={11}
      />

      <button onClick={buscar}>Buscar</button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}


