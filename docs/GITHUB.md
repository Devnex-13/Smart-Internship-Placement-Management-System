# Publish to GitHub (Devnex-13)

Repository is ready locally with **3 commits** on `main`. Secrets (`.env`, `venv`, `node_modules`) are excluded via `.gitignore`.

## Step 1 — Create an empty repo on GitHub

1. Sign in: [github.com/Devnex-13](https://github.com/Devnex-13)
2. Click **New repository**
3. **Repository name:** `Smart-Internship-Placement-Management-System`  
   (Do not use `&` in the repo name.)
4. **Public**
5. Do **not** add README, `.gitignore`, or license (already in this project)
6. Click **Create repository**

## Step 2 — Push from your PC (PowerShell)

Replace nothing if you used the name above:

```powershell
cd "D:\Python_Full_Stack\Python_Full_Stack_Projects\Smart_Internship_&_Palcement_Management_System"

git remote add origin https://github.com/Devnex-13/Smart-Internship-Placement-Management-System.git

git push -u origin main
```

GitHub will ask you to sign in (browser or Personal Access Token).

### If `remote origin already exists`

```powershell
git remote set-url origin https://github.com/Devnex-13/Smart-Internship-Placement-Management-System.git
git push -u origin main
```

### If push is rejected (remote has commits)

Only if you accidentally initialized the repo with a README on GitHub:

```powershell
git pull origin main --rebase
git push -u origin main
```

## Step 3 — Verify

Open:

`https://github.com/Devnex-13/Smart-Internship-Placement-Management-System`

You should see 3 commits:

1. `docs: add README and project documentation`
2. `feat(backend): Django REST API, JWT auth, and admin modules`
3. `feat(frontend): React TypeScript portal with role dashboards`

## Personal Access Token (if password fails)

GitHub no longer accepts account passwords for Git over HTTPS.

1. GitHub → **Settings** → **Developer settings** → **Personal access tokens** → **Tokens (classic)**
2. Generate token with scope **`repo`**
3. Use the token as the password when `git push` prompts you

## Never commit

- `backend/.env` (use `backend/.env.example` only)
- `.venv/` / `venv/`
- `node_modules/`
- `backend/db.sqlite3`
- `backend/media/` uploads
