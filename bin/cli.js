#!/usr/bin/env node

import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import chalk from 'chalk';
import prompts from 'prompts';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const SKILLS_ROOT = path.join(__dirname, '..');

const STANDALONE_SKILLS = [
  { name: 'istmx-architecture', desc: 'Root project-overview.md, architecture.md, non-destructive AGENTS.md & clean architecture', dir: 'istmx-architecture' },
  { name: 'istmx-brainstorming', desc: 'Socratic intent discovery, approach trade-offs & design doc hard gate', dir: 'istmx-brainstorming' },
  { name: 'istmx-planning', desc: 'Bite-sized implementation plans, task execution & progress ledgers', dir: 'istmx-planning' },
  { name: 'istmx-clean-code', desc: 'Clean code rules, naming, functions, smells, error handling & Kent Beck style', dir: 'istmx-clean-code' },
  { name: 'istmx-tdd-verify', desc: 'Iron-Law TDD, systematic debugging, characterization tests & verification gate', dir: 'istmx-tdd-verify' },
  { name: 'istmx-multi-agent', desc: 'Subagent-driven development, parallel dispatch, worktrees & dual review', dir: 'istmx-multi-agent' },
  { name: 'istmx-code-review', desc: 'SHA-bounded code review, technical pushback & senior engineering checklists', dir: 'istmx-code-review' },
  { name: 'istmx-backend-patterns', desc: 'Backend architecture, scaling thresholds, DB/API patterns & capacity scripts', dir: 'istmx-backend-patterns' },
  { name: 'istmx-ddia-systems', desc: 'Data-intensive systems, storage engines, replication, transactions & stability', dir: 'istmx-ddia-systems' },
  { name: 'istmx-security-audit', desc: 'Auth/session hardening, vulnerability patterns, compliance & secret scans', dir: 'istmx-security-audit' },
  { name: 'istmx-devops', desc: 'CI/CD pipelines, Docker, Kubernetes, rollbacks, observability & risk scripts', dir: 'istmx-devops' },
  { name: 'istmx-harness-audit', desc: 'AI coding-agent harness audit, 6 factory stations & L0-L5 autonomy ladder', dir: 'istmx-harness-audit' },
  { name: 'istmx-system-design', desc: '4-step system design, capacity math, building blocks & worked examples', dir: 'istmx-system-design' },
  { name: 'istmx-ddd', desc: 'Domain-Driven Design: bounded contexts, aggregates, events & strategic design', dir: 'istmx-ddd' },
  { name: 'istmx-refactoring', desc: 'Safe green-to-green refactoring, smell catalog & simplifying conditionals', dir: 'istmx-refactoring' },
  { name: 'istmx-pragmatic-eng', desc: 'Orthogonality, tracer bullets, Design by Contract, reversibility & estimation', dir: 'istmx-pragmatic-eng' },
  { name: 'istmx-legacy-code', desc: 'Legacy change algorithm, seams, characterization tests & dependency breaking', dir: 'istmx-legacy-code' },
  { name: 'istmx-ml-engineering', desc: 'ML pipelines, dataset triage, RAG, fine-tuning, evals & GPU memory scripts', dir: 'istmx-ml-engineering' },
  { name: 'istmx-tech-docs', desc: 'Developer docs, API references, procedures, release notes & doc audits', dir: 'istmx-tech-docs' },
  { name: 'istmx-team-topologies', desc: 'Conway law, 4 team types, interaction modes, cognitive load & fracture planes', dir: 'istmx-team-topologies' },
  { name: 'istmx-diagnose-agent', desc: 'Forensic agent session diagnostics, stumbles, repeated work & cost analysis', dir: 'istmx-diagnose-agent' },
  { name: 'istmx-postgres-design', desc: 'PostgreSQL table design, indexing, partitioning & SQL optimization patterns', dir: 'istmx-postgres-design' }
];

async function discoverSkills() {
  const skills = [];

  for (const item of STANDALONE_SKILLS) {
    const fullPath = path.join(SKILLS_ROOT, item.dir);
    try {
      await fs.access(path.join(fullPath, 'SKILL.md'));
      skills.push({ ...item, sourcePath: fullPath, group: 'Core' });
    } catch {
      // Skip if missing
    }
  }

  const workflowRoot = path.join(SKILLS_ROOT, 'istm-workflow');
  try {
    const entries = await fs.readdir(workflowRoot, { withFileTypes: true });
    for (const entry of entries.sort((a, b) => a.name.localeCompare(b.name))) {
      if (!entry.isDirectory()) continue;
      const skillPath = path.join(workflowRoot, entry.name);
      try {
        await fs.access(path.join(skillPath, 'SKILL.md'));
        skills.push({
          name: entry.name,
          desc: 'Workflow skill',
          sourcePath: skillPath,
          group: 'Workflow'
        });
      } catch {
        // Skip directories without SKILL.md
      }
    }
  } catch {
    // Skip if istm-workflow is absent
  }

  return skills;
}

function parseArgs(argv) {
  const flags = { global: false, project: false, list: false, help: false };
  const requestedSkills = [];

  for (const arg of argv) {
    if (arg === 'install') continue;
    if (arg === '--global' || arg === '-g') flags.global = true;
    else if (arg === '--project' || arg === '-p') flags.project = true;
    else if (arg === '--list' || arg === '-l') flags.list = true;
    else if (arg === '--help' || arg === '-h') flags.help = true;
    else if (!arg.startsWith('-')) requestedSkills.push(arg);
  }

  return { flags, requestedSkills };
}

function printCatalog(skills) {
  console.log(chalk.bold('\n@istmx/skills — Modular Engineering Skills (https://skills.istmx.xyz)\n'));
  console.log('Install any skill directly:');
  console.log(chalk.cyan('  npx @istmx/skills <skill-name>             ') + chalk.dim('(prompts for Global or Project)'));
  console.log(chalk.cyan('  npx @istmx/skills <skill-name> --project   ') + chalk.dim('(installs to ./.agents/skills/<skill>)'));
  console.log(chalk.cyan('  npx @istmx/skills <skill-name> --global    ') + chalk.dim('(installs to ~/.agents/skills/<skill>)\n'));

  console.log(chalk.bold('Core Skills (istmx-*):'));
  for (const s of skills.filter((x) => x.group === 'Core')) {
    console.log(`  ${chalk.cyan(`npx @istmx/skills ${s.name}`.padEnd(42))} ${chalk.dim(s.desc)}`);
  }

  const workflow = skills.filter((x) => x.group === 'Workflow');
  if (workflow.length > 0) {
    console.log(chalk.bold('\nWorkflow Skills (istm-workflow):'));
    for (const s of workflow) {
      console.log(`  ${chalk.cyan(`npx @istmx/skills ${s.name}`)}`);
    }
  }

  console.log('\nDocs: ' + chalk.dim('https://skills.istmx.xyz\n'));
}

async function main() {
  const skills = await discoverSkills();
  const { flags, requestedSkills } = parseArgs(process.argv.slice(2));

  if (flags.help || flags.list || requestedSkills.length === 0) {
    printCatalog(skills);
    return;
  }

  const selectedSkills = [];
  for (const name of requestedSkills) {
    const match = skills.find((s) => s.name === name);
    if (!match) {
      console.error(chalk.red(`Unknown skill: "${name}". Run "npx @istmx/skills --list" to see available skills.`));
      process.exit(1);
    }
    selectedSkills.push(match);
  }

  let installScope = flags.global ? 'global' : flags.project ? 'project' : null;
  if (!installScope) {
    const scopeAnswer = await prompts({
      type: 'select',
      name: 'scope',
      message: 'Where should the skill(s) be installed?',
      choices: [
        { title: `Project (${path.join(process.cwd(), '.agents', 'skills')})`, value: 'project' },
        { title: `Global  (${path.join(os.homedir(), '.agents', 'skills')})`, value: 'global' }
      ]
    });

    if (!scopeAnswer.scope) {
      console.log(chalk.red('\nInstallation cancelled.'));
      process.exit(1);
    }
    installScope = scopeAnswer.scope;
  }

  const baseDir = installScope === 'global' ? os.homedir() : process.cwd();
  const targetSkillsDir = path.join(baseDir, '.agents', 'skills');

  await fs.mkdir(targetSkillsDir, { recursive: true });
  console.log(chalk.cyan(`\n⚙ Installing into ${targetSkillsDir}...\n`));

  for (const skill of selectedSkills) {
    const dest = path.join(targetSkillsDir, skill.name);
    await fs.rm(dest, { recursive: true, force: true });
    await fs.cp(skill.sourcePath, dest, { recursive: true });
    console.log(chalk.green(`  ✓ Installed ${chalk.bold(skill.name)} → ${dest}`));
  }

  console.log(chalk.bold.magenta('\n✨ Done! Your AI agent can now use the installed skill(s).\n'));
}

main().catch((err) => {
  console.error(chalk.red('Error during installation:'), err);
  process.exit(1);
});
