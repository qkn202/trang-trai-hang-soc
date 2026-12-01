import { describe, expect, it } from 'vitest';

interface GateFinding {
  ruleId: string;
  file: string;
  line: number;
  detail: string;
}

interface GateModule {
  MIN_TEST_FILE_COUNT: number;
  MIN_E2E_SPEC_COUNT: number;
  scanSecretsInSources: (entries: Array<{ path: string; content: string }>) => GateFinding[];
  scanTestGamingInSources: (entries: Array<{ path: string; content: string }>) => GateFinding[];
  collectRepoSecretScanTargets: () => Array<{ path: string; content: string }>;
  collectRepoTestFiles: () => Array<{ path: string; content: string }>;
}

async function loadGateModule(): Promise<GateModule> {
  const rel = '../../../scripts/' + 'deterministic-gate.mjs';
  return (await import(/* @vite-ignore */ rel)) as unknown as GateModule;
}

describe('Deterministic Gate Evaluator Calibration (Playbook §10 & §11)', () => {
  it('passes known-good code and flags all 6 labeled secret rules without exposing raw values', async () => {
    const gate = await loadGateModule();

    const good = gate.scanSecretsInSources([
      {
        path: 'src/sample.ts',
        content: 'export const API_ENV = process.env.PUBLIC_MODE ?? "safe";\nexport const label = "Gringotts";',
      },
    ]);
    expect(good).toEqual([]);

    const fakeGoogle = ['AI', 'za', 'SyA1234567890abcdef1234567890abcdef12'].join('');
    const fakeGhp = ['ghp', '_', '1234567890abcdef1234567890abcdef1234'].join('');
    const fakeOpenAi = ['sk', '-proj-', '1234567890abcdef1234567890abcdef'].join('');
    const fakePem = ['-----BEGIN ', 'PRIVATE KEY-----'].join('');
    const fakeAws = ['AK', 'IA', '1234567890ABCDEF'].join('');
    const fakeFirebase = ['FIREBASE_', 'TOKEN="1//0gAbCdEfGhIjKlMnOpQrStUvWxYz123456"'].join('');

    const bad = gate.scanSecretsInSources([
      {
        path: 'src/leaked.ts',
        content: [
          `const g = "${fakeGoogle}";`,
          `const p = "${fakeGhp}";`,
          `const o = "${fakeOpenAi}";`,
          `const k = "${fakePem}";`,
          `const a = "${fakeAws}";`,
          fakeFirebase,
        ].join('\n'),
      },
    ]);

    expect(bad.map((f) => f.ruleId)).toEqual([
      'SEC-GOOGLE-API-KEY',
      'SEC-GITHUB-PAT',
      'SEC-OPENAI-KEY',
      'SEC-PRIVATE-KEY',
      'SEC-AWS-ACCESS-KEY',
      'SEC-HARDCODED-FIREBASE-TOKEN',
    ]);
    expect(bad.map((f) => f.line)).toEqual([1, 2, 3, 4, 5, 6]);
    for (const finding of bad) {
      expect(finding.detail).not.toContain(fakeGoogle);
      expect(finding.detail).not.toContain(fakeGhp);
      expect(finding.detail).not.toContain(fakeOpenAi);
      expect(finding.detail).not.toContain(fakeAws);
      expect(finding.detail).not.toContain('0gAbCdEf');
    }
  });

  it('passes clean tests and catches all 7 labeled anti-test-gaming patterns', async () => {
    const gate = await loadGateModule();

    const good = gate.scanTestGamingInSources([
      {
        path: 'src/sim/__tests__/good.test.ts',
        content: [
          `// Note: never skip tests with it.${'skip'}(...) in production suites`,
          'describe("ok", () => {',
          '  it("checks exact value", () => {',
          '    expect(2 + 2).toBe(4);',
          '  });',
          '});',
        ].join('\n'),
      },
    ]);
    expect(good).toEqual([]);

    const bad = gate.scanTestGamingInSources([
      {
        path: 'src/sim/__tests__/gamed.test.ts',
        content: [
          `// @ts-${'nocheck'}`,
          `// @ts-${'ignore'}`,
          `it.${'skip'}("broken", () => {});`,
          `test.${'only'}("focused", () => {});`,
          `test.${'fixme'}("deferred", () => {});`,
          `it.${'todo'}("unwritten");`,
          `${'xit'}("muted", () => {});`,
        ].join('\n'),
      },
    ]);

    expect(bad.map((f) => f.ruleId)).toEqual([
      'GATE-NO-TS-NOCHECK',
      'GATE-NO-TS-IGNORE',
      'GATE-NO-SKIP',
      'GATE-NO-ONLY',
      'GATE-NO-FIXME',
      'GATE-NO-TODO',
      'GATE-NO-XTEST',
    ]);
    expect(bad.map((f) => f.line)).toEqual([1, 2, 3, 4, 5, 6, 7]);
  });

  it('scans the live repo including tests/e2e specs and public/minigames with zero findings', async () => {
    const gate = await loadGateModule();
    const secretTargets = gate.collectRepoSecretScanTargets();
    expect(secretTargets.length).toBeGreaterThan(50);
    expect(secretTargets.some((t) => t.path.startsWith('tests/e2e/'))).toBe(true);
    expect(secretTargets.some((t) => t.path.startsWith('public/minigames/'))).toBe(true);
    expect(gate.scanSecretsInSources(secretTargets)).toEqual([]);

    const testFiles = gate.collectRepoTestFiles();
    const unitFiles = testFiles.filter((f) => f.path.endsWith('.test.ts'));
    const e2eFiles = testFiles.filter((f) => f.path.endsWith('.spec.ts'));
    expect(unitFiles.length).toBeGreaterThanOrEqual(gate.MIN_TEST_FILE_COUNT);
    expect(e2eFiles.length).toBeGreaterThanOrEqual(gate.MIN_E2E_SPEC_COUNT);
    expect(e2eFiles.some((f) => f.path === 'tests/e2e/smoke.spec.ts')).toBe(true);

    expect(gate.scanTestGamingInSources(testFiles)).toEqual([]);
  });
});
