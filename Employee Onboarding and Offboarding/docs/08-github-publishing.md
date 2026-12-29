# GitHub publishing instructions

Publish this project to **your own** GitHub account. Do not use a faculty account. Do not paste a password or access token into any file, chat, or remote URL.

## Suggested repository name
`servicenow-project-04-employee-onboarding`

## Browser method
1. Sign in at https://github.com with your own account.
2. Create a new repository named `servicenow-project-04-employee-onboarding`.
3. Leave it empty. Do not add a README on GitHub if you will upload this folder.
4. Upload the extracted package files, or use GitHub Desktop.
5. Confirm the repository shows this README and only Project 04 files.
6. Make the repository public only when your faculty asks for a public link.

## Command-line method
```bash
cd Student-04-Project-04
git init
git add .
git status
git commit -m "Add Project 04 learning package and my implementation notes"
git branch -M main
git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/servicenow-project-04-employee-onboarding.git
git push -u origin main
```

Sign in through the browser prompt, Git Credential Manager, GitHub CLI, or SSH. If a command asks for a password, stop and use the official GitHub login flow instead.

## Optional helper
From the extracted package:

```bash
bash scripts/publish-to-github.sh
```

The helper checks Git, checks whether GitHub authentication is already available, and then helps you create the repository in **your** account. It never asks for a password and never prints a token.

## After publishing
- Replace `<YOUR_NAME>` in your notes with your name.
- Add your own screenshots under `screenshots/`.
- Commit again after you add test evidence.
