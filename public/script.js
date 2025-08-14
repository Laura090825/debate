const chatDiv = document.getElementById('chat');
const btnSoñador = document.getElementById('btnSoñador');
const btnRealista = document.getElementById('btnRealista');
const btnLimpiar = document.getElementById('btnLimpiar');

async function cargarHistorial() {
  const res = await fetch('http://localhost:5000/api/conversation');
  const data = await res.json();
  chatDiv.innerHTML = '';
  data.forEach(item => {
    const p = document.createElement('p');
    p.textContent = `${item.expert.toUpperCase()}: ${item.message}`;
    chatDiv.appendChild(p);
  });
}

async function pedirRespuesta(experto) {
  const res = await fetch(`http://localhost:5000/api/conversation/respond/${experto}`, {
    method: 'POST',
  });
  const data = await res.json();
  cargarHistorial();
}

btnSoñador.onclick = () => pedirRespuesta('soñador');
btnRealista.onclick = () => pedirRespuesta('realista');
btnLimpiar.onclick = async () => {
  await fetch('http://localhost:5000/api/conversation', { method: 'DELETE' });
  cargarHistorial();
}

window.onload = cargarHistorial;
