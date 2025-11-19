# DESIGNDOCK_MERN_UPDATED

This repository contains a MERN (MongoDB, Express, React, Node) project organized into `client/` and `server/` folders.

Repository structure
- `client/` — React front-end (Vite). Contains its own `package.json` and build outputs.
- `server/` — Express/MongoDB backend. Contains its own `package.json`.
- `config/` — DB and configuration helpers for server.
- `controllers/`, `models/`, `routes/`, `middleware/` — server code organization.
- `scripts/` — utility scripts (e.g., seeding data).

Quick start

- Install dependencies:

```powershell
# Install server deps
cd server; npm install; cd ..

# Install client deps
cd client\DesignDock; npm install; cd ..\..
```

- Run server (development):

```powershell
cd server; npm run dev
```

- Run client (development):

```powershell
cd client\DesignDock; npm run dev
```

Git / GitHub

- This project can be initialized and pushed to a remote. Example commands (run from repository root):

```powershell
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/Swarup-git-hub/designdock_v1.git
git push -u origin main
```

If push fails due to authentication, ensure your Git credentials are configured or use a personal access token.

Notes
- Keep environment secrets (DB URI, JWT secrets) in `.env` files — these are in `.gitignore`.
- Consider adding CI workflows for linting and deployment under `.github/workflows`.
