import { useState } from "react";
import "../App.css";

export default function CrearBoleta({ cliente, productos, setProductos, onFinalizar }) {
  const [descripcion, setDescripcion] = useState("");
  const [cantidad, setCantidad] = useState(1);
  const [precio, setPrecio] = useState("");

  const agregarProducto = () => {
    const precioNum = parseFloat(precio);

    if (!descripcion || cantidad <= 0 || precioNum <= 0) return;

    const nuevo = {
      descripcion,
      cantidad,
      precio: precioNum,
      total: cantidad * precioNum,
    };

    setProductos([...productos, nuevo]);

    setDescripcion("");
    setCantidad(1);
    setPrecio("");
  };

    const eliminarProducto = (index) => {
    const nuevos = productos.filter((_, i) => i !== index);
    setProductos(nuevos);
  };


  return (
    <div>
      <h2>Crear Boleta</h2>

      <h3>Cliente</h3>
      {cliente.tipo === "persona" ? (
        <p>{cliente.nombres} {cliente.apellidoPaterno} {cliente.apellidoMaterno}</p>
      ) : (
        <p>{cliente.razonSocial}</p>
      )}

      <h3>Agregar Producto</h3>

      <input
        type="text"
        placeholder="Descripción"
        value={descripcion}
        onChange={(e) => setDescripcion(e.target.value)}
      />

      <input
        type="number"
        min={1}
        value={cantidad}
        onChange={(e) => setCantidad(Number(e.target.value))}
      />

      {/* INPUT DE PRECIO SIN FLECHAS Y SOLO NÚMEROS */}
      <input
        type="text"
        placeholder="Precio"
        value={precio}
        onChange={(e) => {
          const value = e.target.value;

          // Permitir solo números con un punto
          if (/^\d*\.?\d*$/.test(value)) {
            setPrecio(value);
          }
        }}
        style={{
          MozAppearance: "textfield"
        }}
        className="border p-2 rounded w-full"
      />

      <button onClick={agregarProducto}>Agregar</button>

      {productos.length > 0 && (
        <table>
  <thead>
    <tr>
      <th>Descripción</th>
      <th>Cantidad</th>
      <th>Precio</th>
      <th>Total</th>
      <th>Acciones</th> {/* Nueva columna */}
    </tr>
  </thead>
  <tbody>
    {productos.map((p, i) => (
      <tr key={i}>
        <td>{p.descripcion}</td>
        <td>{p.cantidad}</td>
        <td>{p.precio}</td>
        <td>{p.total}</td>
        <td>
          <button 
            className="btn-delete"
            onClick={() => eliminarProducto(i)}
          >
            Eliminar
          </button>
        </td>
      </tr>
    ))}
  </tbody>
</table>

      )}

      {productos.length > 0 && (
        <button style={{ marginTop: "20px" }} onClick={onFinalizar}>
          Continuar a Vista Previa
        </button>
      )}
    </div>
  );
}

