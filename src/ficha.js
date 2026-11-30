// Aluno 4: NOME COMPLETO DO ALUNO 4
// Módulo de Ficha de Personagem

function criarFicha(nome, classe, nivel) {
  return {
    nome,
    classe,
    nivel,
    hp: 100 + (nivel - 1) * 10,
    mana: 50 + (nivel - 1) * 5,
    inventario: [],
  };
}

module.exports = { criarFicha };
