// Seletores principais
const botaoAdicionar = document.querySelector(".btn-adicionar");
const botaoExcluir = document.querySelector(".btn-excluir");
const botaoConcluir = document.querySelector(".btn-concluir");

const adicionar = document.getElementById("adicionar");
const caixaEntrada = document.getElementById("caixaEntrada");
const inputTarefa = document.getElementById("inputTarefa");
const selectImportancia = document.getElementById("selectImportancia");
const botaoSalvar = document.getElementById("btnSalvar");
const botaoCancelar = document.getElementById("btnCancelar");
const lista = document.getElementById("listaTarefas");

/* ============================================================
   Funções utilitárias
============================================================ */
function getImportanciaData(importancia) {
  const niveis = {
    alta: { emoji: "🔥", prioridade: 3 },
    media: { emoji: "⚡", prioridade: 2 },
    baixa: { emoji: "😊", prioridade: 1 },
  };
  return niveis[importancia] || niveis.baixa;
}

function ordenarLista() {
  const itens = Array.from(lista.querySelectorAll("li"));
  itens.sort(
    (a, b) =>
      b.getAttribute("data-prioridade") - a.getAttribute("data-prioridade")
  );
  lista.innerHTML = "";
  itens.forEach((li) => lista.appendChild(li));
}

function criarBotao(texto, classe, cor, callback) {
  const botao = document.createElement("span");
  botao.textContent = texto;
  botao.classList.add(classe);
  botao.style.cursor = "pointer";
  botao.style.color = cor;
  botao.addEventListener("click", callback);
  return botao;
}

/* ============================================================
   Funções de ação
============================================================ */
function adicionarTarefa() {
  const tarefa = inputTarefa.value.trim();
  const importancia = selectImportancia.value;

  if (!tarefa) return alert("Digite uma tarefa válida!");

  const { emoji, prioridade } = getImportanciaData(importancia);

  const item = document.createElement("li");
  item.setAttribute("data-prioridade", prioridade);

  const texto = document.createElement("span");
  texto.textContent = tarefa;

  const simbolo = document.createElement("span");
  simbolo.textContent = emoji;

  item.append(texto, simbolo);
  lista.appendChild(item);

  ordenarLista();
  caixaEntrada.style.display = "none";
}

function mostrarCaixaAdicionar() {
  caixaEntrada.style.display = "block";
  inputTarefa.value = "";
  selectImportancia.value = "baixa";
  inputTarefa.focus();
}

function cancelarAdicionar() {
  caixaEntrada.style.display = "none";
}

function habilitarExclusao() {
  lista.querySelectorAll("li").forEach((item) => {
    if (!item.querySelector(".excluirTarefa")) {
      const botaoX = criarBotao(" ❌", "excluirTarefa", "red", () =>
        item.remove()
      );
      item.appendChild(botaoX);
    }
  });
}

function habilitarConclusao() {
  lista.querySelectorAll("li").forEach((item) => {
    if (!item.querySelector(".concluirTarefa")) {
      const botaoCheck = criarBotao(" ✅", "concluirTarefa", "green", () => {
        item.style.textDecoration = "line-through";
        item.style.color = "gray";
        botaoCheck.remove();
      });
      item.appendChild(botaoCheck);
    }
  });
}

/* ============================================================
   Eventos
============================================================ */
botaoAdicionar.addEventListener("click", mostrarCaixaAdicionar);
botaoSalvar.addEventListener("click", adicionarTarefa);
botaoCancelar.addEventListener("click", cancelarAdicionar);
botaoExcluir.addEventListener("click", habilitarExclusao);
botaoConcluir.addEventListener("click", habilitarConclusao);