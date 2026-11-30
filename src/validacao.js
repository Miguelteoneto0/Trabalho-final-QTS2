// Aluno 5: NOME COMPLETO DO ALUNO 5
// Módulo de Validação e XP

function validarNome(nome) {
  return typeof nome === "string" && nome.trim().length > 0 && !/\d/.test(nome);
}

function calcularBonusXP(xpBase, percentual) {
  return xpBase * percentual;
}

function somarXP(a, b) {
  return a + b;
}

module.exports = { validarNome, calcularBonusXP, somarXP };
