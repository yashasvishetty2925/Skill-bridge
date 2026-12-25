import { spawn } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const TIMEOUT_MS = 5000;
const MAX_OUTPUT = 16000;

function spawnOnce(cmd, args, { cwd, stdin = '', timeoutMs = TIMEOUT_MS } = {}) {
  return new Promise((resolve) => {
    const start = Date.now();
    let settled = false;
    const finish = (res) => {
      if (settled) return;
      settled = true;
      resolve(res);
    };

    let child;
    try {
      child = spawn(cmd, args, { cwd, windowsHide: true });
    } catch (err) {
      return finish({
        code: -1,
        stdout: '',
        stderr: err.message,
        spawnErrCode: err.code || '',
        timedOut: false,
        ms: Date.now() - start,
      });
    }

    let stdout = '';
    let stderr = '';
    let timedOut = false;

    const timer = setTimeout(() => {
      timedOut = true;
      child.kill('SIGKILL');
    }, timeoutMs);

    child.stdout.on('data', (chunk) => {
      if (stdout.length < MAX_OUTPUT) stdout += chunk.toString();
    });
    child.stderr.on('data', (chunk) => {
      if (stderr.length < MAX_OUTPUT) stderr += chunk.toString();
    });
    child.stdin.on('error', () => {});

    child.on('error', (err) => {
      clearTimeout(timer);
      finish({
        code: -1,
        stdout,
        stderr: err.message,
        spawnErrCode: err.code || '',
        timedOut: false,
        ms: Date.now() - start,
      });
    });

    child.on('close', (code) => {
      clearTimeout(timer);
      finish({
        code: code ?? -1,
        stdout,
        stderr,
        spawnErrCode: '',
        timedOut,
        ms: Date.now() - start,
      });
    });

    if (stdin !== undefined && stdin !== null) {
      child.stdin.write(String(stdin));
    }
    child.stdin.end();
  });
}

async function runProcess(cmd, args, opts = {}) {
  const transient = new Set(['UNKNOWN', 'EBUSY', 'EACCES', 'ETXTBSY']);
  for (let attempt = 0; attempt < 3; attempt++) {
    const res = await spawnOnce(cmd, args, opts);
    if (!transient.has(res.spawnErrCode) && !/spawn (UNKNOWN|EBUSY|EACCES|ETXTBSY)/.test(res.stderr || '')) {
      return res;
    }
    await new Promise((r) => setTimeout(r, 250 * (attempt + 1)));
  }
  return spawnOnce(cmd, args, opts);
}

function normalizeOut(s) {
  return String(s || '')
    .replace(/\r\n/g, '\n')
    .trim();
}

export async function runCodeAgainstTests({ language, code, testCases }) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'skillbridge-code-'));
  try {
    let runCmd = '';
    let runArgs = [];

    if (language === 'JavaScript') {
      const file = path.join(tmpDir, 'solution.mjs');
      fs.writeFileSync(file, code, 'utf8');
      runCmd = process.execPath;
      runArgs = [file];
    } else if (language === 'Python') {
      const file = path.join(tmpDir, 'solution.py');
      fs.writeFileSync(file, code, 'utf8');
      runCmd = process.platform === 'win32' ? 'python' : 'python3';
      runArgs = [file];
    } else if (language === 'C') {
      const src = path.join(tmpDir, 'solution.c');
      const exeName = process.platform === 'win32' ? 'solution.exe' : 'solution';
      const exe = path.join(tmpDir, exeName);
      fs.writeFileSync(src, code, 'utf8');
      const comp = await runProcess('gcc', ['-O2', 'solution.c', '-o', exeName], { cwd: tmpDir, timeoutMs: 15000 });
      if (comp.code !== 0) {
        return {
          compileError: comp.timedOut ? 'C compilation timed out.' : (comp.stderr || comp.stdout || 'C compilation failed.'),
          results: [],
          passedCount: 0,
          totalCount: testCases.length,
          allPassed: false,
        };
      }
      runCmd = exe;
      runArgs = [];
    } else if (language === 'C++') {
      const src = path.join(tmpDir, 'solution.cpp');
      const exeName = process.platform === 'win32' ? 'solution.exe' : 'solution';
      const exe = path.join(tmpDir, exeName);
      fs.writeFileSync(src, code, 'utf8');
      const comp = await runProcess('g++', ['-std=c++14', '-O2', 'solution.cpp', '-o', exeName], { cwd: tmpDir, timeoutMs: 15000 });
      if (comp.code !== 0) {
        return {
          compileError: comp.timedOut ? 'C++ compilation timed out.' : (comp.stderr || comp.stdout || 'C++ compilation failed.'),
          results: [],
          passedCount: 0,
          totalCount: testCases.length,
          allPassed: false,
        };
      }
      runCmd = exe;
      runArgs = [];
    } else if (language === 'Java') {
      const src = path.join(tmpDir, 'Solution.java');
      fs.writeFileSync(src, code, 'utf8');
      const comp = await runProcess('javac', ['Solution.java'], { cwd: tmpDir, timeoutMs: 15000 });
      if (comp.code !== 0) {
        return {
          compileError: comp.timedOut
            ? 'Java compilation timed out.'
            : (comp.stderr || comp.stdout || 'Java compilation failed (make sure public class Solution is defined).'),
          results: [],
          passedCount: 0,
          totalCount: testCases.length,
          allPassed: false,
        };
      }
      runCmd = 'java';
      runArgs = ['-cp', '.', 'Solution'];
    } else {
      return {
        compileError: `Unsupported language: ${language}`,
        results: [],
        passedCount: 0,
        totalCount: testCases.length,
        allPassed: false,
      };
    }

    const results = [];
    let passedCount = 0;

    for (let i = 0; i < testCases.length; i++) {
      const tc = testCases[i];
      const exec = await runProcess(runCmd, runArgs, { cwd: tmpDir, stdin: tc.input });
      const actual = normalizeOut(exec.stdout);
      const expected = normalizeOut(tc.expected);
      const passed = !exec.timedOut && exec.code === 0 && actual === expected;
      if (passed) passedCount += 1;

      results.push({
        index: i + 1,
        input: tc.input.trim(),
        expected,
        actual: exec.timedOut
          ? 'Time Limit Exceeded (5s)'
          : exec.code !== 0
            ? exec.spawnErrCode === 'UNKNOWN'
              ? 'Blocked by Windows Security while launching compiled .exe (try again or whitelist Temp/compiler in Windows Defender).'
              : exec.stderr.trim() || `Exited with code ${exec.code}`
            : actual,
        passed,
        ms: exec.ms,
      });
    }

    return {
      compileError: '',
      results,
      passedCount,
      totalCount: testCases.length,
      allPassed: passedCount === testCases.length,
    };
  } finally {
    try {
      fs.rmSync(tmpDir, { recursive: true, force: true });
    } catch {
      // Ignore transient Windows file locks on temporary artifacts
    }
  }
}
