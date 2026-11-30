// Aluno 1: Miguel Arcanjo Teodoro Neto
// Módulo de Combate

function calcularDano(ataque, defesa) {
  return Math.max(0, ataque - defesa);
}

function aplicarDano(hpAtual, dano) {
  return Math.max(0, hpAtual - dano);
}

function curar(hpAtual, cura, hpMaximo) {
  return Math.min(hpMaximo, hpAtual + cura);
}

module.exports = { calcularDano, aplicarDano, curar };
