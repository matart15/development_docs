# Development Docs – Reusable Snippets via npx degit

Use these commands to pull curated files/folders from `matart15/development_docs` into any repository.

- Replace `./` with your target path as needed
- Add `#branch` after the path to pin a branch or tag (e.g., `.../project-base#main`)
- Use `--force` to overwrite existing files

---

## 0) Project Bases (git, GitHub, Node package)

```bash
# Git + GitHub base (gitignore, gitattributes, PR templates, issue templates, workflows)
npx degit matart15/development_docs/project-base/git ./ --force

# Node package base (package.json fields, editorconfig, eslint, tsconfig)
npx degit matart15/development_docs/project-base/node ./ --force

# Repo meta (LICENSE, CODEOWNERS, SECURITY, FUNDING, CONTRIBUTING)
npx degit matart15/development_docs/project-base/repo-meta ./ --force
```

---

## 1) Cursor Rules

```bash
# Cursor-specific rules and assistant configuration
npx degit matart15/development_docs/cursor/rules ./ --force
```

---

## 2) Docs

```bash
# General docs (README templates, conventions, contribution guides)
npx degit matart15/development_docs/docs/general ./docs --force

# Project TODO scaffolds
npx degit matart15/development_docs/docs/todo ./docs/todo --force
```

---

## 3) package-scripts

```bash
# package-scripts.yml and helper scripts
npx degit matart15/development_docs/package-scripts ./ --force
```

---

## 4) Firebase

```bash
# Firebase config (firebase.json, .firebaserc examples, emulator config, hosting)
npx degit matart15/development_docs/firebase ./ --force
```

---

## 5) Zod Generator

```bash
# Zod schema generator (scripts, examples, config)
npx degit matart15/development_docs/zod-generator ./ --force
```

---

## 6) shadcn + Tailwind

```bash
# Tailwind + shadcn setup (tailwind config, postcss, base styles, components)
npx degit matart15/development_docs/ui/shadcn-tailwind ./ --force
```

---

### Tips

- Dry run: clone to a temp dir first to preview contents.
- Selective copy: degit supports subpaths; target only what you need.
- Pin versions: use tags/branches for stable reproducibility.
- Merge carefully: review diffs when using `--force`.
