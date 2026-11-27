// Utilitários da linha do tempo das cenas (t em ms).

/** Progresso 0→1 de t entre a e b. */
export const span = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));

/** Trecho de str "digitado" entre a e b. */
export const typed = (str, t, a, b) => str.slice(0, Math.round(span(t, a, b) * str.length));
