const { calcularDano, aplicarDano, curar } = require("../src/combate");

describe("Módulo de Combate", () => {
  test("calcula dano como ataque menos defesa", () => {
    expect(calcularDano(30, 10)).toBe(20);
  });

  test("dano nunca é negativo quando a defesa supera o ataque", () => {
    expect(calcularDano(5, 20)).toBe(0);
  });

  test("HP nunca fica abaixo de zero", () => {
    const hp = aplicarDano(10, 50);
    expect(hp).toBeGreaterThanOrEqual(0);
    expect(hp).toBe(0);
  });

  test("HP diminui corretamente após dano", () => {
    expect(aplicarDano(100, 30)).toBe(70);
  });

  test("cura nunca ultrapassa o HP máximo", () => {
    const hp = curar(90, 50, 100);
    expect(hp).toBeLessThanOrEqual(100);
    expect(hp).toBe(100);
  });

  test("cura abaixo do limite soma normalmente", () => {
    const hp = curar(40, 20, 100);
    expect(hp).toBeLessThan(100);
    expect(hp).toBeGreaterThan(40);
    expect(hp).toBe(60);
  });
});
