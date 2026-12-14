// ÚNICO lugar onde dinheiro vira texto. Valores são sempre centavos inteiros.
// (Feito à mão, sem Intl, porque o suporte a pt-BR varia entre aparelhos.)

/**
 * formatBRL(348260)                   -> "R$ 3.482,60"
 * formatBRL(-4790, { signed: true })  -> "− R$ 47,90"
 * formatBRL(380000, { signed: true }) -> "+ R$ 3.800,00"
 */
export function formatBRL(cents: number, options: { signed?: boolean } = {}): string {
  const abs = Math.abs(Math.round(cents));
  const reais = String(Math.floor(abs / 100)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  const centavos = String(abs % 100).padStart(2, '0');
  const body = `R$ ${reais},${centavos}`;

  if (cents < 0) return `− ${body}`;
  if (cents > 0 && options.signed) return `+ ${body}`;
  return body;
}
