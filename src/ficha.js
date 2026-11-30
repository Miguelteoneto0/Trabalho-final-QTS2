// Aluno 4: Tadeu Felipe Parreira Vasconcelos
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
