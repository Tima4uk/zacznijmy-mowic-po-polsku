import { describe, it, expect } from 'vitest';
import {
  hashSeed,
  deterministicShuffle,
  hasExplicitOptionLabels,
  shuffleDerangement,
} from '../shuffle';

describe('shuffle utilities', () => {
  it('produces deterministic Fisher-Yates permutations and preserves all items', () => {
    const source = ['a', 'b', 'c', 'd', 'e', 'f'];
    const first = deterministicShuffle(source, 'ex-word-bank-1');
    const second = deterministicShuffle(source, 'ex-word-bank-1');
    const other = deterministicShuffle(source, 'ex-word-bank-2');

    expect(first).toEqual(second);
    expect(first).not.toEqual(source);
    expect(first).not.toEqual(other);
    expect([...first].sort()).toEqual([...source].sort());
    // Does not mutate source array
    expect(source).toEqual(['a', 'b', 'c', 'd', 'e', 'f']);
  });

  it('detects explicit A/B/C/D labels on multiple-choice options', () => {
    expect(
      hasExplicitOptionLabels([
        '[ A ] Rejestracja pojazdów',
        '[ B ] Ewidencja ludności',
        '[ C ] Urząd Stanu Cywilnego',
      ])
    ).toBe(true);
    expect(hasExplicitOptionLabels(['A) tak', 'B) nie'])).toBe(true);
    expect(
      hasExplicitOptionLabels([
        'Mieszkam w Polsce.',
        'Mieszkam w Polske.',
        'Mieszkam w Polscy.',
      ])
    ).toBe(false);
  });

  it('produces a true derangement (no element stays at its original index) and is non-cyclic', () => {
    const pairs = Array.from({ length: 6 }, (_, i) => ({
      id: `p-${i}`,
      text: `Item ${i}`,
    }));

    for (let s = 0; s < 20; s++) {
      const shuffled = shuffleDerangement(pairs, `matching-${s}`);
      expect(shuffled).toHaveLength(pairs.length);
      for (let i = 0; i < pairs.length; i++) {
        expect(shuffled[i].id).not.toBe(pairs[i].id);
      }
      expect(shuffled.map((p) => p.id).sort()).toEqual(
        pairs.map((p) => p.id).sort()
      );
    }

    // Works even for 2 items
    const two = [
      { id: '1', text: 'one' },
      { id: '2', text: 'two' },
    ];
    expect(shuffleDerangement(two, 'pair-2').map((x) => x.id)).toEqual([
      '2',
      '1',
    ]);
  });

  it('hashSeed returns consistent unsigned 32-bit integers', () => {
    const h = hashSeed('test-seed');
    expect(h).toBe(hashSeed('test-seed'));
    expect(Number.isInteger(h)).toBe(true);
    expect(h).toBeGreaterThanOrEqual(0);
  });
});
