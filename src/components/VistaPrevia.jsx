import "../App.css";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";


export default function VistaPreviaBoleta({ cliente, productos, onEditar }) {
  const subtotal = productos.reduce((acc, p) => acc + p.total, 0);
  const igv = subtotal * 0.18;
  const total = subtotal + igv;

  const guardarBoleta = async () => {
    const boletaData = {
      cliente,
      productos,
      subtotal,
      igv,
      total,
      fecha: new Date().toISOString(),
    };

    try {
      const res = await fetch("https://examen2-backend-cvfgh2hsb5dfeacw.chilecentral-01.azurewebsites.net//crear-boleta", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(boletaData),
      });

      const data = await res.json();
      console.log("Boleta guardada:", data);

      alert("La boleta se guardó correctamente");
    } catch (error) {
      console.error("Error al guardar la boleta:", error);
      alert("Hubo un error al guardar la boleta");
    }
  };

  // ------------------------------------
  // BOTÓN EXTRA: GENERAR PDF MANUAL
  // ------------------------------------
  const generarPDF = () => {
  const doc = new jsPDF();

  doc.setFontSize(18);
  doc.text("Boleta de Venta", 14, 20);

  doc.setFontSize(12);

  // Datos del cliente
  doc.text("Cliente:", 14, 35);
  doc.text(
    cliente.tipo === "persona"
      ? `${cliente.nombres} ${cliente.apellidoPaterno} ${cliente.apellidoMaterno}`
      : `${cliente.razonSimple || cliente.razonSocial}`,
    14,
    42
  );

  // Tabla de productos con autoTable CORRECTAMENTE
  autoTable(doc, {
    startY: 55,
    head: [["Descripción", "Cantidad", "Precio", "Total"]],
    body: productos.map((p) => [
      p.descripcion,
      p.cantidad,
      p.precio,
      p.total,
    ]),
  });

  // Totales debajo de la tabla
  const y = doc.lastAutoTable.finalY + 10;
  doc.text(`Subtotal: S/ ${subtotal.toFixed(2)}`, 14, y);
  doc.text(`IGV (18%): S/ ${igv.toFixed(2)}`, 14, y + 7);
  doc.text(`Total: S/ ${total.toFixed(2)}`, 14, y + 14);

  // Abrir PDF en una nueva pestaña
  window.open(doc.output("bloburl"));
};


  return (
    <div>
      <h2>Vista Previa de la Boleta</h2>

      <h3>Cliente</h3>
      {cliente.tipo === "persona" ? (
        <p>
          {cliente.nombres} {cliente.apellidoPaterno}{" "}
          {cliente.apellidoMaterno}
        </p>
      ) : (
        <p>{cliente.razonSimple || cliente.razonSocial}</p>
      )}

      <h3>Productos</h3>

      <ul>
        {productos.map((p, i) => (
          <li key={i}>
            {p.descripcion} — {p.cantidad} x {p.precio} = {p.total}
          </li>
        ))}
      </ul>

      <h3>Totales</h3>
      <p>Subtotal: {subtotal.toFixed(2)}</p>
      <p>IGV 18%: {igv.toFixed(2)}</p>
      <p>
        <strong>Total: {total.toFixed(2)}</strong>
      </p>

      <button onClick={onEditar}>Regresar a editar</button>

      <button style={{ marginLeft: "10px" }} onClick={guardarBoleta}>
        Guardar Boleta
      </button>

      {/* NUEVO BOTÓN */}
      <button style={{ marginLeft: "10px" }} onClick={generarPDF}>
        Generar PDF
        </button>

    </div>
  );
}




