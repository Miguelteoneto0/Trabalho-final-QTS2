// Aluno 3: Arthur Oliveira Gonçalves
// Módulo de Magia

function conjurarFeitico(mana, custo, danoMagico, alvos) {
  if (mana < custo) {
    throw new Error("Mana insuficiente");
  }
  if (alvos === 0) {
    throw new Error("Não é possível dividir o dano por zero alvos");
  }
  return {
    manaRestante: mana - custo,
    danoPorAlvo: danoMagico / alvos,
  };
}

module.exports = { conjurarFeitico };
