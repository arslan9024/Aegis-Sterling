import { describe, expect, it } from 'vitest';
import { evaluateFolderOrganization } from './folderOrganization.rule.ts';

describe('evaluateFolderOrganization', () => {
  it('passes when a folder has a barrel and paradigm-separated files', () => {
    const res = evaluateFolderOrganization([
      'index.ts',
      'deal.types.ts',
      'deal.constants.ts',
      'deal.fp.ts',
      'deal.io.ts',
      'deal.service.ts',
      'DealCard.tsx',
      'deal.fp.test.ts',
    ]);
    expect(res.ok).toBe(true);
    expect(res.hasBarrel).toBe(true);
    expect(res.strayFiles).toEqual([]);
  });

  it('flags missing barrel and unrecognized stray files', () => {
    const res = evaluateFolderOrganization(['helpers.ts', 'DealCard.tsx']);
    expect(res.ok).toBe(false);
    expect(res.hasBarrel).toBe(false);
    expect(res.missingRecommended).toEqual(['index.ts']);
    expect(res.strayFiles).toEqual(['helpers.ts']);
  });
});
