const { criarMochila, adicionarItem, removerItem } = require("../src/inventario");

describe("Módulo de Inventário", () => {
  let mochila;

  beforeEach(() => {
    mochila = criarMochila();
  });

  test("mochila nova começa vazia", () => {
    expect(mochila).toEqual([]);
  });

  test("item adicionado está na mochila", () => {
    adicionarItem(mochila, "Poção de Vida");
    expect(mochila).toContain("Poção de Vida");
  });

  test("item não adicionado não está na mochila", () => {
    adicionarItem(mochila, "Poção de Vida");
    expect(mochila).not.toContain("Escudo");
  });

  test("lista final está correta após remoção", () => {
    adicionarItem(mochila, "Poção de Vida");
    adicionarItem(mochila, "Escudo");
    adicionarItem(mochila, "Espada");
    removerItem(mochila, "Escudo");
    expect(mochila).toEqual(["Poção de Vida", "Espada"]);
  });

  test("remover item inexistente não altera a mochila", () => {
    adicionarItem(mochila, "Escudo");
    removerItem(mochila, "Arco");
    expect(mochila).toEqual(["Escudo"]);
  });
});
