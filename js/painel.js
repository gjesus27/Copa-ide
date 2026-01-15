// js/painel.js
import { app } from "./firebase-config.js";
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

import {
  getAuth,
  onAuthStateChanged,
  signOut
} from "https://www.gstatic.com/firebasejs/12.6.0/firebase-auth.js";

const db = getFirestore(app);
const auth = getAuth(app);

// --- proteção da página: redireciona se não logado ---
onAuthStateChanged(auth, user => {
  // se estiver em página de painel e não tiver user, manda pro login
  if (document.getElementById("jogadorNome") && !user) {
    window.location.href = "./login.html";
  }
});

// logout
const logoutBtn = document.getElementById("logoutBtn");
logoutBtn?.addEventListener("click", async () => {
  await signOut(auth);
  window.location.href = "./login.html";
});

// helpers DOM
const listaJog = document.getElementById("lista-jogadores-painel"); // opcional listagem interna
const listaTimes = document.getElementById("lista-times-painel");
const listaCom = document.getElementById("lista-comissao-painel");

// ---------- Funções de CRUD ----------
window.showSection = function(sectionId) {
  document.querySelectorAll(".section-box").forEach(s => s.style.display = "none");
  const el = document.getElementById(sectionId);
  if (el) el.style.display = "block";
};

// SALVAR JOGADOR
window.salvarJogador = async function() {
  const nome = document.getElementById("jogadorNome").value.trim();
  const idade = document.getElementById("jogadorIdade").value;
  const posicao = document.getElementById("jogadorPosicao").value.trim();
  const categoria = document.getElementById("jogadorCategoria").value;
  const time = document.getElementById("jogadorTime").value.trim();
  const foto = document.getElementById("jogadorFoto").value.trim();

  if (!nome || !categoria || !time) {
    alert("Preencha nome, categoria e time!");
    return;
  }

  await addDoc(collection(db, "jogadores"), { nome, idade, posicao, categoria, time, foto });
  alert("Jogador cadastrado!");
  carregarJogadoresPainel();
};

// SALVAR TIME
window.salvarTime = async function() {
  const nome = document.getElementById("timeNome").value.trim();
  const escudo = document.getElementById("timeEscudo").value.trim();

  const sel = document.getElementById("timeCategorias");
  const categorias = sel ? [...sel.selectedOptions].map(o => o.value) : [];

  if (!nome || categorias.length === 0) { alert("Preencha nome e categorias!"); return; }

  await addDoc(collection(db, "times"), { nome, escudo, categorias });
  alert("Time cadastrado!");
  carregarTimesPainel();
};

// SALVAR COMISSÃO
window.salvarComissao = async function() {
  const nome = document.getElementById("comissaoNome").value.trim();
  const funcao = document.getElementById("comissaoFuncao").value;
  const time = document.getElementById("comissaoTime").value.trim();
  const foto = document.getElementById("comissaoFoto").value.trim();

  if (!nome || !funcao || !time) { alert("Preencha todos os campos!"); return; }

  await addDoc(collection(db, "comissao"), { nome, funcao, time, foto });
  alert("Comissão cadastrada!");
  carregarComissaoPainel();
};

// LISTAGENS DENTRO DO PAINEL (opcional)
export async function carregarJogadoresPainel() {
  if (!document.getElementById("lista-jogadores-painel")) return;
  const el = document.getElementById("lista-jogadores-painel");
  el.innerHTML = "";
  const snap = await getDocs(collection(db, "jogadores"));
  snap.forEach(docItem => {
    const j = docItem.data();
    el.innerHTML += `
      <div class="jogador">
        <img src="${j.foto || 'https://via.placeholder.com/180x120?text=sem+foto'}" alt="${j.nome}">
        <p><strong>${j.nome}</strong></p>
        <p>${j.posicao} - ${j.time}</p>
        <p>Categoria: ${j.categoria}</p>
        <div style="display:flex;gap:6px;justify-content:center;">
          <button onclick="editarJogador('${docItem.id}')">Editar</button>
          <button onclick="deletarJogador('${docItem.id}')">Excluir</button>
        </div>
      </div>`;
  });
}

export async function carregarTimesPainel() {
  if (!document.getElementById("lista-times-painel")) return;
  const el = document.getElementById("lista-times-painel");
  el.innerHTML = "";
  const snap = await getDocs(collection(db, "times"));
  snap.forEach(docItem => {
    const t = docItem.data();
    el.innerHTML += `
      <div class="jogador">
        <img src="${t.escudo || 'https://via.placeholder.com/120'}" alt="${t.nome}">
        <p><strong>${t.nome}</strong></p>
        <p>Categorias: ${t.categorias?.join(", ")}</p>
        <div style="display:flex;gap:6px;justify-content:center;">
          <button onclick="editarTime('${docItem.id}')">Editar</button>
          <button onclick="deletarTime('${docItem.id}')">Excluir</button>
        </div>
      </div>`;
  });
}

export async function carregarComissaoPainel() {
  if (!document.getElementById("lista-comissao-painel")) return;
  const el = document.getElementById("lista-comissao-painel");
  el.innerHTML = "";
  const snap = await getDocs(collection(db, "comissao"));
  snap.forEach(docItem => {
    const c = docItem.data();
    el.innerHTML += `
      <div class="jogador">
        <img src="${c.foto || 'https://via.placeholder.com/120'}" alt="${c.nome}">
        <p><strong>${c.nome}</strong></p>
        <p>${c.funcao} - ${c.time}</p>
        <div style="display:flex;gap:6px;justify-content:center;">
          <button onclick="editarComissao('${docItem.id}')">Editar</button>
          <button onclick="deletarComissao('${docItem.id}')">Excluir</button>
        </div>
      </div>`;
  });
}

// DELETAR helpers
window.deletarJogador = async function(id) {
  await deleteDoc(doc(db, "jogadores", id));
  carregarJogadoresPainel();
};
window.deletarTime = async function(id) {
  await deleteDoc(doc(db, "times", id));
  carregarTimesPainel();
};
window.deletarComissao = async function(id) {
  await deleteDoc(doc(db, "comissao", id));
  carregarComissaoPainel();
};

// STUBS de editar (você pode implementar modal/form depois)
window.editarJogador = function(id) { alert("Implementar edição. id: " + id); };
window.editarTime = function(id) { alert("Implementar edição. id: " + id); };
window.editarComissao = function(id) { alert("Implementar edição. id: " + id); };

// inicia as listagens do painel (se estiver na página)
window.addEventListener("load", () => {
  carregarJogadoresPainel();
  carregarTimesPainel();
  carregarComissaoPainel();
});
