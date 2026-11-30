#!/usr/bin/env node
// Branded installer: prints the haple.io logo, then installs the skills with the open Skills CLI.
import { spawn } from 'node:child_process'
import { readFileSync, readdirSync } from 'node:fs'
import { createRequire } from 'node:module'
import { dirname, join, relative } from 'node:path'
import { fileURLToPath } from 'node:url'
import * as p from '@clack/prompts'

const SOURCE = 'hapleio/website-marketing-skills'
const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const VERSION = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version

const color = process.stdout.isTTY && !process.env.NO_COLOR
const paint = (code) => (s) => (color ? `\x1b[${code}m${s}\x1b[0m` : s)
const bold = paint('1;97')
const thin = paint('37')
// Sky blue #38BDF8 as an exact colour, so terminal themes can't remap it (plain cyan shows purple in some).
// Terminals without 24-bit colour get the closest 256-colour match.
const truecolor = /truecolor|24bit/i.test(process.env.COLORTERM ?? '')
const sky = paint(truecolor ? '38;2;56;189;248' : '38;5;75')
const dim = paint('2')

// "haple.io" bright, "(skills)" lighter (it starts at column SPLIT), then "website-marketing" in sky blue.
const TOP = [
  '▌     ▜     ▘    ▗▘  ▌ ▘▜ ▜   ▝▖',
  '▛▌▀▌▛▌▐ █▌  ▌▛▌  ▐ ▛▘▙▘▌▐ ▐ ▛▘ ▌',
  '▌▌█▌▙▌▐▖▙▖▗ ▌▙▌  ▐ ▄▌▛▖▌▐▖▐▖▄▌ ▌',
  '    ▌            ▝▖           ▗▘',
]
const BOTTOM = [
  '     ▌   ▘▗            ▌   ▗ ▘',
  '▌▌▌█▌▛▌▛▘▌▜▘█▌▄▖▛▛▌▀▌▛▘▙▘█▌▜▘▌▛▌▛▌',
  '▚▚▘▙▖▙▌▄▌▌▐▖▙▖  ▌▌▌█▌▌ ▛▖▙▖▐▖▌▌▌▙▌',
  '                                ▄▌',
]
const SPLIT = 16

function showLogo() {
  console.log()
  for (const line of TOP) console.log('  ' + bold(line.slice(0, SPLIT)) + thin(line.slice(SPLIT)))
  for (const line of BOTTOM) console.log('  ' + sky(line))
  console.log()
  console.log('  ' + dim(`v${VERSION} · untested draft · github.com/${SOURCE}`))
  console.log()
}

// One line per skill for the overview. Times are rough estimates for one site or one slice.
const GUIDE = {
  'usp-builder': { time: '1–2 h', makes: 'One-sentence USP backed by customer evidence' },
  'keyword-planning': { time: '2–3 h', makes: 'Keyword-to-page map; each cluster is a slice' },
  'marketing-content': { time: '1–2 h / page', makes: 'Page copy, meta tags, open proof gaps' },
  'conversion-funnel': { time: '30–60 min', makes: 'One macro conversion and named tracking events' },
  'platform-setup': { time: '2–4 h', makes: 'Search Console, Analytics and Ads, tested' },
  'performance-review': { time: '15 min / week', makes: 'What to keep, drop or fix, per slice' },
  'marketing-reviewer': { time: '15 min / step', makes: '1–10 scores and the top three fixes' },
  'marketing-slices': { time: 'used by all', makes: 'The slice register every step updates' },
}

function showOverview(skills) {
  const steps = skills.filter((s) => s.step)
  const support = skills.filter((s) => !s.step)
  const row = (n, s) => {
    const g = GUIDE[s.name] ?? { time: '', makes: '' }
    console.log(`  ${dim(n.padEnd(3))}${sky(s.name.padEnd(20))}${g.time.padEnd(15)}${dim(g.makes)}`)
  }
  console.log(`  Start with ${sky('usp-builder')}, then one step per session, in order.`)
  console.log(`  Every step saves its output in ${sky('./marketing/')}.`)
  console.log()
  for (const s of steps) row(s.step, s)
  for (const s of support) row('+', s)
  console.log()
  console.log('  ' + bold('End result:') + ' a site with an evidence-backed USP, pages built to rank and')
  console.log('  convert, every conversion tracked, Ads bidding only on real sales, and a weekly')
  console.log('  review that tells you which slice to fix next.')
  console.log()
}

// Reads name and description from each bundled skills/<name>/SKILL.md frontmatter.
function bundledSkills() {
  const dir = join(ROOT, 'skills')
  return readdirSync(dir, { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => {
      const text = readFileSync(join(dir, d.name, 'SKILL.md'), 'utf8')
      const front = text.split('---')[1] ?? ''
      const field = (key) => front.match(new RegExp(`^${key}:\\s*"?(.+?)"?\\s*$`, 'm'))?.[1] ?? ''
      return { name: field('name') || d.name, description: field('description'), step: field('  workflow-step') }
    })
    .sort((a, b) => (a.step || '9').localeCompare(b.step || '9') || a.name.localeCompare(b.name))
}

function parseArgs(argv) {
  const opts = { command: 'install', skills: [], agents: [], all: false, yes: false, global: false, copy: false, help: false }
  let list = null
  for (const arg of argv) {
    if (arg === '-s' || arg === '--skill') list = opts.skills
    else if (arg === '-a' || arg === '--agent') list = opts.agents
    else if (arg.startsWith('-')) {
      list = null
      if (arg === '--all') opts.all = true
      else if (arg === '-y' || arg === '--yes') opts.yes = true
      else if (arg === '-g' || arg === '--global') opts.global = true
      else if (arg === '--copy') opts.copy = true
      else if (arg === '-l' || arg === '--list') opts.command = 'list'
      else if (arg === '--full') opts.full = true
      else if (arg === '-h' || arg === '--help') opts.help = true
      else throw new Error(`Unknown option: ${arg}`)
    } else if (list) list.push(arg)
    else if (['install', 'add', 'i'].includes(arg)) opts.command = 'install'
    else if (['list', 'ls'].includes(arg)) opts.command = 'list'
    else if (arg === 'help') opts.help = true
    else throw new Error(`Unknown command: ${arg}`)
  }
  return opts
}

function showHelp() {
  console.log(`  Usage: npx website-marketing-skills [install|list] [options]

  install (default)   Pick skills and install them into this project
  list                Show the steps, time and output of each skill
                      (add --full for each skill's full description)

  Options
    -s, --skill <names>   Install only these skills
        --all             Install every skill without asking
    -y, --yes             Skip prompts (installs every skill unless --skill is given)
    -a, --agent <names>   Target specific agents, e.g. claude-code codex
    -g, --global          Install for your user instead of this project
        --copy            Copy files instead of symlinking
    -h, --help            Show this help
`)
}

function showList(skills, full) {
  if (!full) return showOverview(skills)
  for (const s of skills) {
    console.log('  ' + sky(s.name) + (s.step ? dim(`  step ${s.step}`) : dim('  supporting')))
    console.log('  ' + dim(s.description))
    console.log()
  }
}

function runSkillsCli(args) {
  const bin = createRequire(import.meta.url).resolve('skills/bin/cli.mjs')
  return new Promise((resolve) => {
    const child = spawn(process.execPath, [bin, ...args], { stdio: ['ignore', 'pipe', 'pipe'] })
    let stdout = ''
    let stderr = ''
    child.stdout.on('data', (d) => (stdout += d))
    child.stderr.on('data', (d) => (stderr += d))
    child.on('close', (code) => resolve({ code, stdout, stderr }))
  })
}

async function install(opts, skills) {
  const names = skills.map((s) => s.name)
  let chosen = opts.skills.length ? opts.skills : null
  const unknown = (chosen ?? []).filter((n) => !names.includes(n))
  if (unknown.length) throw new Error(`Unknown skill: ${unknown.join(', ')}. Run with --list to see them.`)

  p.intro(bold(' website-marketing installer '))
  if (!chosen && (opts.all || opts.yes)) chosen = names
  if (!chosen) {
    const picked = await p.multiselect({
      message: 'Which skills should be installed? (space to toggle, enter to confirm)',
      options: skills.map((s) => ({ value: s.name, label: s.name, hint: s.step ? `step ${s.step}` : 'supporting' })),
      initialValues: names,
      required: true,
    })
    if (p.isCancel(picked)) return p.cancel('Nothing installed.'), 1
    chosen = picked
  }

  const args = ['add', SOURCE, '-s', ...chosen]
  if (opts.agents.length) args.push('-a', ...opts.agents)
  if (opts.global) args.push('-g')
  if (opts.copy) args.push('--copy')
  args.push('-y', '--json')

  const spin = p.spinner()
  spin.start(`Installing ${chosen.length} skill${chosen.length === 1 ? '' : 's'} from ${SOURCE}`)
  const result = await runSkillsCli(args)
  let rows
  try {
    rows = JSON.parse(result.stdout)
  } catch {
    spin.stop('Install failed')
    const reason = result.stderr.trim().split('\n').at(-1) || `skills CLI exited with code ${result.code}`
    p.log.error(reason)
    return 1
  }
  const failed = rows.filter((r) => r.status === 'failed')
  spin.stop(failed.length ? 'Installed with errors' : 'Installed')
  for (const r of rows) {
    const where = r.path ? dim(`  ${relative(process.cwd(), r.path) || r.path}`) : ''
    if (r.status === 'failed') p.log.error(`${r.name ?? 'unknown'}: ${r.error ?? r.reason ?? 'failed'}`)
    else p.log.success(`${r.name}${where}`)
  }
  const agents = [...new Set(rows.flatMap((r) => r.agents ?? []))]
  if (agents.length) {
    const shown = agents.slice(0, 4).join(', ') + (agents.length > 4 ? ` and ${agents.length - 4} more` : '')
    p.log.info(`Available to: ${shown}`)
  }
  p.outro(failed.length ? 'Some skills failed. See the errors above.' : 'Next: start a session and say "Run usp-builder for my website."')
  return failed.length || result.code ? 1 : 0
}

async function main(argv) {
  let opts
  try {
    opts = parseArgs(argv)
  } catch (err) {
    console.error(err.message)
    return 2
  }
  showLogo()
  if (opts.help) return showHelp(), 0
  const skills = bundledSkills()
  if (opts.command === 'list') return showList(skills, opts.full), 0
  if (!opts.skills.length && !opts.all && !opts.yes) showOverview(skills)
  try {
    return await install(opts, skills)
  } catch (err) {
    p.log.error(err.message)
    return 1
  }
}

process.exitCode = await main(process.argv.slice(2))
