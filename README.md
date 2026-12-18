# Customer Satisfaction Predictor

A simple website that predicts whether a customer will be satisfied, based on their experience ratings.

- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js + Express (`server.js`)

## Run locally in VS Code

1. Install Node.js from https://nodejs.org
2. Open this folder in VS Code, then open the terminal (Ctrl + `)
3. Install packages:
   ```
   npm install
   ```
4. Start the backend:
   ```
   npm start
   ```
5. Open `index.html` (Live Server extension, or just double-click it)

If the backend is not running, the website still works using the same formula copied inside `script.js`.

## Publish on GitHub Pages

1. Create a new repository on GitHub
2. In the VS Code terminal:
   ```
   git init
   git add .
   git commit -m "Customer satisfaction predictor"
   git branch -M main
   git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPO.git
   git push -u origin main
   ```
3. On GitHub: Settings, then Pages, then set Source to "Deploy from a branch", choose `main` and `/ (root)`, and Save
4. Your site will be live at `https://YOUR-USERNAME.github.io/YOUR-REPO/`

Note: GitHub Pages only hosts the frontend. The Node backend runs only on your computer.
