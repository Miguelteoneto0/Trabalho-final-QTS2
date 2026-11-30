const { validarNome, calcularBonusXP, somarXP } = require("../src/validacao");

describe("Módulo de Validação de Nomes", () => {
  test("nome sem números é válido", () => {
    const nome = "Aragorn";
    expect(validarNome(nome)).toBe(true);
    expect(nome).toMatch(/^\D+$/);
  });

  test("nome com números é inválido", () => {
    const nome = "Drag0n123";
    expect(nome).toMatch(/\d/);
    expect(validarNome(nome)).toBe(false);
  });

  test("nome vazio é inválido", () => {
    expect(validarNome("   ")).toBe(false);
  });
});

describe("Módulo de XP", () => {
  test("0.1 + 0.2 não é exatamente 0.3, por isso usa-se toBeCloseTo", () => {
    expect(somarXP(0.1, 0.2)).not.toBe(0.3);
    expect(somarXP(0.1, 0.2)).toBeCloseTo(0.3);
  });

  test("bônus de XP com valores decimais", () => {
    expect(calcularBonusXP(0.7, 0.1)).toBeCloseTo(0.07, 5);
  });

  test("bônus de 15% sobre 200 de XP", () => {
    expect(calcularBonusXP(200, 0.15)).toBeCloseTo(30);
  });
});
