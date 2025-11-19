const BASE_URL = "http://localhost:3001";

export async function buscarPorDni(dni) {
  const res = await fetch(`${BASE_URL}/api/dni/${dni}`);
  return res.json();
}

export async function buscarPorRuc(ruc) {
  const res = await fetch(`${BASE_URL}/api/ruc/${ruc}`);
  return res.json();
}

export async function getTipoCambio() {
  const res = await fetch(`${BASE_URL}/api/tipo-cambio`);
  return res.json();
}

export async function crearBoleta(data) {
  const res = await fetch(`${BASE_URL}/api/boleta`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data)
  });
  return res.json();
}
