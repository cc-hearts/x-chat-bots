[简体中文](README.md) | English

# X-Chat Bots

An independent, lightweight, original X-Chat Bot SOUL library with a Vue + Nuxt showcase site.

Each bot is stored as a single `bot.json` containing its metadata, Chinese SOUL, and English SOUL. The repository does not manage agents, models, permissions, schedules, or personal long-term memory.

## Features

- 12 original high-frequency bots across engineering, writing, product, data, content, and productivity.
- Nuxt static site with directory, search, category and tag filters, dedicated detail pages, SOUL copy, and light/dark themes.
- One-click Chinese/English switching for both the interface and bot definitions.
- Node validation and deterministic catalog generation.
- Local development and static deployment.

## Links

- Live site: https://cc-hearts.github.io/x-chat-bots/
- Repository: https://github.com/cc-hearts/x-chat-bots
- Full catalog: [bots/README.md](bots/README.md)

The first release includes:

- Engineering: code review, debugging, software architecture, refactoring, testing, dependency upgrades, full-stack delivery
- Technical writing
- Product planning
- Data analysis
- Content creation
- Daily productivity

## Use in X-Chat

1. Find a role in [bots/README.md](bots/README.md) or the live site.
2. Open its detail page and copy the SOUL definition in your preferred language.
3. Paste it into X-Chat's Role and Responsibilities (SOUL.md) editor.
4. Configure the agent, model, permissions, or schedule separately if needed.
5. Keep `MEMORY.md` local and private.

This project does not provide an import CLI.

## Run the showcase site

Node.js 22 or newer and pnpm are required.

```bash
cd app
pnpm install
pnpm dev
```

Generate the static site:

```bash
cd app
pnpm generate
```

The output is written to `app/.output/public` and can be deployed to any static host. Pushing to `main` automatically deploys to GitHub Pages.

## Content tooling

Run from the repository root:

```bash
node --test tests/*.test.mjs
node scripts/validate.mjs
node scripts/catalog.mjs
node scripts/catalog.mjs --check
```

- `validate.mjs` validates single-JSON metadata plus Chinese and English SOUL structure.
- `catalog.mjs` generates `catalog.json`, `bots/README.md`, and `app/data/bots.json`.
- `--check` verifies generated files are current without writing them.

## Repository structure

```text
bots/<slug>/bot.json    Bot metadata and bilingual SOUL content
app/                    Nuxt showcase site
app/data/bots.json      Generated frontend data
scripts/                Validation and catalog generation
tests/                  Root Node tests
catalog.json            Generated machine-readable catalog
```

## Contributing

Read [CONTRIBUTING.md](CONTRIBUTING.md) before adding or changing a bot.

All content must be original or rewritten from general practices. Do not include personal information, credentials, local paths, or third-party copyrighted text.

## License

[MIT](LICENSE)
