#!/usr/bin/env node
/**
 * Deterministic Pre-Release Gate Pipeline (Playbook §11 & §12).
 *
 * Runs cheap objective checks before semantic review or deploy:
 *   1. lockfile_check   — verifies package-lock.json exists
 *   2. secret_scan      — scans tracked source/script/test/minigame files for hardcoded secrets/keys
 *   3. anti_test_gaming — blocks .skip / .only / .fixme / .todo / xit / xdescribe / @ts-ignore / @ts-nocheck & test count drops
 *   4. typecheck        — npx tsc --noEmit
 *   5. sprite_validator — node tools/validate-sprites.mjs
 *   6. hpvn_policy      — node scripts/test-hpvn-core.mjs
 *   7. unit_tests       — npx vitest run (skipped with --fast)
 *   8. production_build — npm run build (skipped with --fast)
 *   9. e2e_tests        — npm run test:e2e (enabled with --with-e2e)
 *
 * Emits a structured, secret-free observability trace on completion.
 */
import { execFileSync } from 'node:child_process';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(fileURLToPath(new URL('.', import.meta.url)), '..');
export const MIN_TEST_FILE_COUNT = 75;
export const MIN_E2E_SPEC_COUNT = 1;

/** Secret detection rules (evaluated line-by-line on source files, never printing raw matched secret values). */
export const SECRET_RULES = [
  { id: 'SEC-GOOGLE-API-KEY', re: /\bAIza[0-9A-Za-z_-]{30,}\b/ },
  { id: 'SEC-GITHUB-PAT', re: /\b(?:ghp_[0-9A-Za-z]{30,}|github_pat_[0-9A-Za-z_]{40,})\b/ },
  { id: 'SEC-OPENAI-KEY', re: /\bsk-(?:proj-)?[0-9A-Za-z_-]{24,}\b/ },
  { id: 'SEC-PRIVATE-KEY', re: /-----BEGIN (?:RSA |EC |OPENSSH |DSA )?PRIVATE KEY-----/ },
  { id: 'SEC-AWS-ACCESS-KEY', re: /\bAKIA[0-9A-Z]{16}\b/ },
  { id: 'SEC-HARDCODED-FIREBASE-TOKEN', re: /\bFIREBASE_TOKEN\s*=\s*['"]?[0-9A-Za-z_/.:-]{20,}/ },
];

/** Anti-test-gaming rules (§11: block silent test skipping, focusing, or type suppression in test files). */
export const TEST_GAMING_RULES = [
  { id: 'GATE-NO-SKIP', re: /\b(?:it|test|describe)\s*\.\s*skip\s*\(/ },
  { id: 'GATE-NO-ONLY', re: /\b(?:it|test|describe)\s*\.\s*only\s*\(/ },
  { id: 'GATE-NO-FIXME', re: /\b(?:it|test|describe)\s*\.\s*fixme\s*\(/ },
  { id: 'GATE-NO-TODO', re: /\b(?:it|test)\s*\.\s*todo\s*\(/ },
  { id: 'GATE-NO-XTEST', re: /\b(?:xit|xtest|xdescribe)\s*\(/ },
  { id: 'GATE-NO-TS-NOCHECK', re: /@ts-nocheck\b/ },
  { id: 'GATE-NO-TS-IGNORE', re: /@ts-ignore\b/ },
];

/** Pure scanner for secret leaks across [{ path, content }] inputs. */
export function scanSecretsInSources(entries) {
  const findings = [];
  for (const { path: filePath, content } of entries) {
    const lines = content.split(/\r?\n/);
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      for (const rule of SECRET_RULES) {
        if (rule.re.test(line)) {
          findings.push({
            ruleId: rule.id,
            file: filePath,
            line: i + 1,
            detail: `Potential secret detected by ${rule.id} (value redacted)`,
          });
        }
      }
    }
  }
  return findings;
}

/** Pure scanner for test-gaming patterns across [{ path, content }] test inputs. */
export function scanTestGamingInSources(entries) {
  const findings = [];
  for (const { path: filePath, content } of entries) {
    const lines = content.split(/\r?\n/);
    for (let i = 0; i < lines.length; i += 1) {
      const line = lines[i];
      const trimmed = line.trim();
      const isComment = trimmed.startsWith('//') || trimmed.startsWith('*');
      for (const rule of TEST_GAMING_RULES) {
        const isTsDirective = rule.id === 'GATE-NO-TS-NOCHECK' || rule.id === 'GATE-NO-TS-IGNORE';
        if (isComment && !isTsDirective) continue;
        if (rule.re.test(line)) {
          findings.push({
            ruleId: rule.id,
            file: filePath,
            line: i + 1,
            detail: trimmed.slice(0, 120),
          });
        }
      }
    }
  }
  return findings;
}

function walkFiles(dir, predicate, out = []) {
  if (!existsSync(dir)) return out;
  for (const entry of readdirSync(dir)) {
    if (entry === 'node_modules' || entry === 'dist' || entry === '.git') continue;
    const full = join(dir, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      walkFiles(full, predicate, out);
    } else if (predicate(full)) {
      out.push(full);
    }
  }
  return out;
}

export function collectRepoSecretScanTargets(rootDir = ROOT) {
  const textExts = new Set(['.ts', '.tsx', '.js', '.mjs', '.cjs', '.json', '.css', '.html', '.yml', '.yaml', '.toml', '.py', '.sh']);
  const dirs = ['src', 'scripts', 'tools', 'tests', 'public/minigames', '.github'];
  const files = [];
  for (const d of dirs) {
    walkFiles(join(rootDir, d), (f) => textExts.has(extname(f)), files);
  }
  for (const single of ['index.html', 'vite.config.ts', 'vitest.config.ts', 'playwright.config.ts', 'package.json']) {
    const full = join(rootDir, single);
    if (existsSync(full)) files.push(full);
  }
  return files.map((f) => ({ path: relative(rootDir, f).replace(/\\/g, '/'), content: readFileSync(f, 'utf8') }));
}

export function collectRepoTestFiles(rootDir = ROOT) {
  const files = [
    ...walkFiles(join(rootDir, 'src'), (f) => /\.test\.ts$/.test(f)),
    ...walkFiles(join(rootDir, 'tests', 'e2e'), (f) => /\.spec\.ts$/.test(f)),
  ];
  return files.map((f) => ({ path: relative(rootDir, f).replace(/\\/g, '/'), content: readFileSync(f, 'utf8') }));
}

function runShellStep(cmd, args, cwd) {
  execFileSync(cmd, args, { cwd, stdio: 'pipe', encoding: 'utf8' });
}

function formatShellDiagnostics(err) {
  const combined = [err?.stdout, err?.stderr]
    .map((s) => (typeof s === 'string' ? s.trim() : ''))
    .filter(Boolean)
    .join('\n--- stderr ---\n')
    .trim();
  const raw = combined || String(err?.message || err);
  return raw.length > 1600 ? `...(truncated)...\n${raw.slice(-1600)}` : raw;
}

export function runDeterministicGates({ fast = false, withE2e = false, rootDir = ROOT } = {}) {
  const runId = `gate-${Date.now().toString(36)}`;
  const startedAt = new Date().toISOString();
  const trace = [];
  let failed = false;

  const execGate = (name, fn) => {
    const t0 = Date.now();
    try {
      const meta = fn() ?? {};
      trace.push({ gate: name, status: 'pass', duration_ms: Date.now() - t0, ...meta });
      console.log(`✓ [${name}] pass (${Date.now() - t0}ms)`);
    } catch (err) {
      failed = true;
      const diagnostics = err?.diagnostics ?? formatShellDiagnostics(err);
      trace.push({ gate: name, status: 'fail', duration_ms: Date.now() - t0, diagnostics });
      console.error(`✗ [${name}] FAIL (${Date.now() - t0}ms)`);
      if (Array.isArray(diagnostics)) {
        for (const d of diagnostics) {
          console.error(`  • [${d.ruleId}] ${d.file}:${d.line} — ${d.detail}`);
        }
      } else {
        console.error(diagnostics);
      }
    }
  };

  execGate('lockfile_check', () => {
    const lockPath = join(rootDir, 'package-lock.json');
    if (!existsSync(lockPath) || statSync(lockPath).size < 100) {
      throw new Error('Missing or empty package-lock.json');
    }
    return { lockfile: 'package-lock.json' };
  });

  execGate('secret_scan', () => {
    const targets = collectRepoSecretScanTargets(rootDir);
    const findings = scanSecretsInSources(targets);
    if (findings.length > 0) {
      const e = new Error(`${findings.length} potential secret(s) detected`);
      e.diagnostics = findings;
      throw e;
    }
    return { files_scanned: targets.length };
  });

  execGate('anti_test_gaming', () => {
    const tests = collectRepoTestFiles(rootDir);
    const unitCount = tests.filter((t) => t.path.endsWith('.test.ts')).length;
    const e2eCount = tests.filter((t) => t.path.endsWith('.spec.ts')).length;
    if (unitCount < MIN_TEST_FILE_COUNT) {
      throw new Error(`Test count floor regression: found ${unitCount} unit test files < minimum ${MIN_TEST_FILE_COUNT}`);
    }
    if (e2eCount < MIN_E2E_SPEC_COUNT) {
      throw new Error(`E2E spec floor regression: found ${e2eCount} E2E specs < minimum ${MIN_E2E_SPEC_COUNT}`);
    }
    const findings = scanTestGamingInSources(tests);
    if (findings.length > 0) {
      const e = new Error(`${findings.length} test-gaming pattern(s) blocked`);
      e.diagnostics = findings;
      throw e;
    }
    return { test_files_checked: tests.length, unit_test_files: unitCount, e2e_spec_files: e2eCount };
  });

  if (!failed) {
    execGate('typecheck', () => {
      runShellStep('npx', ['tsc', '--noEmit'], rootDir);
    });
  }

  if (!failed) {
    execGate('sprite_validator', () => {
      runShellStep('node', ['tools/validate-sprites.mjs'], rootDir);
    });
  }

  if (!failed) {
    execGate('hpvn_policy', () => {
      runShellStep('node', ['scripts/test-hpvn-core.mjs'], rootDir);
    });
  }

  if (!failed && !fast) {
    execGate('unit_tests', () => {
      runShellStep('npx', ['vitest', 'run'], rootDir);
    });
  }

  if (!failed && !fast) {
    execGate('production_build', () => {
      runShellStep('npm', ['run', 'build'], rootDir);
    });
  }

  if (!failed && withE2e) {
    execGate('e2e_tests', () => {
      runShellStep('npm', ['run', 'test:e2e'], rootDir);
    });
  }

  const summary = {
    run_id: runId,
    started_at: startedAt,
    mode: withE2e ? 'full+e2e' : fast ? 'fast' : 'full',
    verdict: failed ? 'fail' : 'pass',
    gates: trace,
  };
  console.log('\n--- GATE TRACE SUMMARY ---');
  console.log(JSON.stringify(summary, null, 2));
  return summary;
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const args = new Set(process.argv.slice(2));
  const result = runDeterministicGates({
    fast: args.has('--fast'),
    withE2e: args.has('--with-e2e'),
  });
  process.exit(result.verdict === 'pass' ? 0 : 1);
}
