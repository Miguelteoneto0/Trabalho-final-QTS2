const { conjurarFeitico } = require("../src/magia");

describe("Módulo de Magia", () => {
  test("conjura feitiço consumindo mana e dividindo o dano", () => {
    expect(conjurarFeitico(50, 20, 90, 3)).toEqual({
      manaRestante: 30,
      danoPorAlvo: 30,
    });
  });

  test("lança erro quando não há mana suficiente", () => {
    expect(() => conjurarFeitico(10, 30, 60, 2)).toThrow("Mana insuficiente");
  });

  test("lança erro ao dividir o dano por zero alvos", () => {
    expect(() => conjurarFeitico(50, 10, 60, 0)).toThrow();
  });

  test("mensagem de erro de zero alvos é descritiva", () => {
    expect(() => conjurarFeitico(50, 10, 60, 0)).toThrow(/zero alvos/);
  });

  test("mana exatamente igual ao custo não lança erro", () => {
    expect(() => conjurarFeitico(20, 20, 40, 1)).not.toThrow();
  });
});
