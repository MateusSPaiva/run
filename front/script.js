const corridas = [
  { distancia: 5, tempo: 30 },
  { distancia: 10, tempo: 65 },
];

const listEl = document.getElementById("list");

function calcularPace(distancia, tempo) {
  const pace = tempo / distancia;
  const min = Math.floor(pace);
  const seg = Math.round((pace - min) * 60);
  return `${min}:${seg.toString().padStart(2, "0")}`;
}

function renderCorridas() {
  corridas.forEach((corrida) => {
    const corridaEl = document.createElement("div");
    corridaEl.classList.add("corrida");

    const distanciaEl = document.createElement("p");
    const tempoEl = document.createElement("p");
    const paceEl = document.createElement("p");

    distanciaEl.textContent = `Distância: ${corrida.distancia} km`;
    tempoEl.textContent = `Tempo: ${corrida.tempo} min`;
    paceEl.textContent = `Pace: ${calcularPace(corrida.distancia, corrida.tempo)} min/km`;

    corridaEl.appendChild(distanciaEl);
    corridaEl.appendChild(tempoEl);
    corridaEl.appendChild(paceEl);

    listEl.appendChild(corridaEl);
  });
}

const form = document.querySelector("form");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const distanciaInput = document.getElementById("distancia");
  const tempoInput = document.getElementById("tempo");

  const distancia = parseFloat(distanciaInput.value);
  const tempo = parseFloat(tempoInput.value);

  if (!distancia || !tempo) return;

  corridas.push({ distancia, tempo });

  const corridaEl = document.createElement("div");
  corridaEl.classList.add("corrida");

  const distanciaEl = document.createElement("p");
  const tempoEl = document.createElement("p");
  const paceEl = document.createElement("p");

  distanciaEl.textContent = `Distância: ${distancia} km`;
  tempoEl.textContent = `Tempo: ${tempo} min`;
  paceEl.textContent = `Pace: ${calcularPace(distancia, tempo)} min/km`;

  corridaEl.appendChild(distanciaEl);
  corridaEl.appendChild(tempoEl);
  corridaEl.appendChild(paceEl);

  listEl.appendChild(corridaEl);

  distanciaInput.value = "";
  tempoInput.value = "";
});

renderCorridas();
