// Aluno 2: Gabriel Luis Ferreira e Silva
// Módulo de Inventário

function criarMochila() {
  return [];
}

function adicionarItem(mochila, item) {
  mochila.push(item);
  return mochila;
}

function removerItem(mochila, item) {
  const indice = mochila.indexOf(item);
  if (indice !== -1) {
    mochila.splice(indice, 1);
  }
  return mochila;
}

module.exports = { criarMochila, adicionarItem, removerItem };
