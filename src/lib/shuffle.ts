/**
 * Детерминированный 32-битный FNV-1a хеш строки для генерации стабильного seed.
 */
export function hashSeed(seed: string): number {
  let hash = 0x811c9dc5;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return hash >>> 0;
}

function createMulberry32(seedNum: number): () => number {
  let t = seedNum >>> 0;
  return () => {
    t = (t + 0x6d2b79f5) >>> 0;
    let r = Math.imul(t ^ (t >>> 15), 1 | t);
    r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
    return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Детерминированное перемешивание Фишера–Йетса без мутации исходного массива.
 */
export function deterministicShuffle<T>(
  items: readonly T[],
  seed: string
): T[] {
  const result = [...items];
  if (result.length <= 1) return result;

  const rand = createMulberry32(hashSeed(seed));
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

const EXPLICIT_OPTION_LABEL_RE = /^\s*\[?\s*[A-D]\s*[\].)]/;

/**
 * Возвращает true, если варианты ответа содержат явные буквенные метки [ A ] / A) / B. и т.п.
 * Такие списки (например, кнопки терминала) нельзя перемешивать, чтобы не сломать порядок A/B/C.
 */
export function hasExplicitOptionLabels(texts: readonly string[]): boolean {
  return texts.some((t) => EXPLICIT_OPTION_LABEL_RE.test(t));
}

/**
 * Детерминированная перестановка без неподвижных точек (derangement):
 * для массива длиной >= 2 ни один элемент не остаётся на своём исходном индексе.
 */
export function shuffleDerangement<T extends { id: string }>(
  items: readonly T[],
  seed: string
): T[] {
  if (items.length <= 1) return [...items];

  for (let attempt = 0; attempt < 8; attempt++) {
    const candidate = deterministicShuffle(items, `${seed}:${attempt}`);
    const hasFixedPoint = candidate.some(
      (item, idx) => item.id === items[idx].id
    );
    if (!hasFixedPoint) {
      return candidate;
    }
  }

  // Fallback: алгоритм Саттоло гарантирует цикл длины n без единой неподвижной точки
  const result = [...items];
  const rand = createMulberry32(hashSeed(`${seed}:sattolo`));
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * i);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}
