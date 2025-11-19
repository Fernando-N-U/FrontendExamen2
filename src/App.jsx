import { useState } from "react";
import BuscarCliente from "./components/BuscarCliente";
import CrearBoleta from "./components/CrearBoleta";
import VistaPreviaBoleta from "./components/VistaPrevia";
import "./App.css";

function App() {
  const [cliente, setCliente] = useState(null);
  const [productos, setProductos] = useState([]);
  const [mostrarVistaPrevia, setMostrarVistaPrevia] = useState(false);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Sistema de Facturación</h1>

      <BuscarCliente onClienteEncontrado={setCliente} />

      {cliente && !mostrarVistaPrevia && (
        <CrearBoleta
          cliente={cliente}
          productos={productos}
          setProductos={setProductos}
          onFinalizar={() => setMostrarVistaPrevia(true)}
        />
      )}

      {cliente && mostrarVistaPrevia && (
        <VistaPreviaBoleta
          cliente={cliente}
          productos={productos}
          onEditar={() => setMostrarVistaPrevia(false)}
        />
      )}
    </div>
  );
}

export default App;

