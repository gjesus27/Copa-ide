// js/script.js
import { app } from "./firebase-config.js";
import {
  getFirestore,
  collection,
  getDocs
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const db = getFirestore(app);

// DOM (estas IDs existem na página bid.html)
const lista = document.getElementById("lista-jogadores");
const filtroCategoria = document.getElementById("filtro-categoria");
const filtroTime = document.getElementById("filtro-time");
const campoBusca = document.getElementById("search");

let jogadores = [];

// carrega jogadores do Firestore
export async function carregarJogadores() {
  if (!lista) return; // se não for a página de listagem, sai

  lista.innerHTML = "";
  jogadores = [];

  const snapshot = await getDocs(collection(db, "jogadores"));
  const timesSet = new Set();

  snapshot.forEach(docItem => {
    const j = docItem.data();
    jogadores.push(j);
    if (j.time) timesSet.add(j.time);
  });

  // popula filtro de times se existir
  if (filtroTime) {
    filtroTime.innerHTML = `<option value="">Todos os times</option>`;
    [...timesSet].sort().forEach(time => {
      filtroTime.innerHTML += `<option value="${time}">${time}</option>`;
    });
  }

  renderizarJogadores();
}

function renderizarJogadores() {
  if (!lista) return;

  const termo = (campoBusca?.value || "").toLowerCase();
  const categoria = filtroCategoria?.value || "";
  const timeSel = filtroTime?.value || "";

  lista.innerHTML = "";

  jogadores
    .filter(j => {
      if (categoria && j.categoria !== categoria) return false;
      if (timeSel && j.time !== timeSel) return false;
      if (termo && !(j.nome || "").toLowerCase().includes(termo)) return false;
      return true;
    })
    .forEach(j => {
      lista.innerHTML += `
        <li class="item">
          <div class="item-image">
            <img src="${j.foto || 'https://via.placeholder.com/100x120?text=sem+foto'}" alt="${j.nome}">
          </div>
          <div class="item-content">
            <h2 class="item-title">${j.nome}</h2>
            <p class="item-subtitle"><i class="fa-regular fa-futbol"></i> Time: ${j.time || '—'}</p>
            <p class="item-description">POSIÇÃO: ${j.posicao || '—'} • IDADE: ${j.idade || '—'}</p>
          </div>
        </li>
      `;
    });
}

// eventos (se existirem os elementos)
campoBusca?.addEventListener("input", renderizarJogadores);
filtroCategoria?.addEventListener("change", renderizarJogadores);
filtroTime?.addEventListener("change", renderizarJogadores);

// auto-exec if this is the page
carregarJogadores().catch(err => console.error("Erro carregarJogadores:", err));
