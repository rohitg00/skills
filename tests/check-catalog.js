const assert = require('node:assert/strict');
const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'skills');
const names = fs.readdirSync(source, { withFileTypes: true })
  .filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
assert.ok(names.length, 'No local skills found');

const read = file => fs.readFileSync(file, 'utf8');
function install(folder, home, skill) {
  const stdout = execFileSync('skills', [
    'add', source, '--skill', skill, '--agent', 'codex', '--copy', '--yes', '--json',
  ], {
    cwd: folder, encoding: 'utf8', timeout: 60000, stdio: 'pipe',
    env: { PATH: process.env.PATH, HOME: home, USERPROFILE: home, DISABLE_TELEMETRY: '1' },
  });
  const results = JSON.parse(stdout);
  for (const row of results) assert.equal(row.status, 'installed', row.error || row.name);
  return results.map(row => row.name).sort();
}

function checkLinks(folder) {
  for (const entry of fs.readdirSync(folder, { recursive: true })) {
    if (!entry.endsWith('.md')) continue;
    const file = path.join(folder, entry);
    for (const [, link] of read(file).matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)) {
      if (/^https?:/.test(link)) continue;
      const target = path.resolve(path.dirname(file), decodeURIComponent(link));
      assert.ok(fs.existsSync(target), file + ' missing ' + link);
      assert.ok(fs.realpathSync(target).startsWith(fs.realpathSync(folder) + path.sep),
        file + ' depends on a file outside the installed skill: ' + link);
    }
  }
}

const guide = read(path.join(root, 'README.md'));
const catalog = [...guide.matchAll(/^\| [^|]+ \| `skills\/([a-z0-9-]+)` \|/gm)].map(m => m[1]);
assert.deepEqual(catalog.sort(), names, 'README catalog differs from skills/');
const cases = read(path.join(root, 'tests/routing.md'));
const destinations = new Set([...cases.matchAll(/^\| `([\w-]+)` \|/gm)].map(m => m[1]));
assert.deepEqual([...destinations].sort(), names, 'Update the routing prompts for new or renamed skills');

const home = fs.mkdtempSync(path.join(os.tmpdir(), 'portable-skills-'));
try {
  for (const name of names) {
    const project = path.join(home, name);
    fs.mkdirSync(project);
    assert.deepEqual(install(project, home, name), [name], 'Could not install ' + name + ' alone');
    const installed = path.join(project, '.agents/skills');
    assert.deepEqual(fs.readdirSync(installed), [name], 'Unexpected sibling skills');
    const folder = path.join(installed, name);
    const text = read(path.join(folder, 'SKILL.md'));
    assert.equal(text, read(path.join(source, name, 'SKILL.md')), 'Installed source differs for ' + name);
    const metadata = text.split(/^---\s*$/m)[1];
    assert.match(metadata, /^description:.*\bUse when\b/m, name + ' needs a concrete trigger');
    checkLinks(folder);
    console.log('Verified standalone install:', name);
  }
} finally {
  fs.rmSync(home, { recursive: true, force: true });
}
