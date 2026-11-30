const { criarFicha } = require("../src/ficha");

describe("Módulo de Ficha de Personagem", () => {
  test("retorna objeto com a estrutura completa para nível 1", () => {
    expect(criarFicha("Aragorn", "Guerreiro", 1)).toEqual({
      nome: "Aragorn",
      classe: "Guerreiro",
      nivel: 1,
      hp: 100,
      mana: 50,
      inventario: [],
    });
  });

  test("atributos escalam com o nível", () => {
    expect(criarFicha("Gandalf", "Mago", 5)).toEqual({
      nome: "Gandalf",
      classe: "Mago",
      nivel: 5,
      hp: 140,
      mana: 70,
      inventario: [],
    });
  });

  test("duas fichas com os mesmos dados são estruturalmente iguais, mas não idênticas", () => {
    const a = criarFicha("Lara", "Arqueira", 2);
    const b = criarFicha("Lara", "Arqueira", 2);
    expect(a).toEqual(b);
    expect(a).not.toBe(b);
  });
});
