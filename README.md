⚡ create-dml-vitewind

Instantly scaffold a modern React + Vite + TailwindCSS project in seconds — powered by DML.DEV 🧠

🪄 What It Does

create-dml-vitewind is a fast, zero-configuration command-line tool that sets up a React + Vite + TailwindCSS project for you — automatically configured and ready to start coding.

No need to manually install dependencies, initialize Tailwind, or edit configuration files — it does everything for you.

🚀 Quick Start
Using NPX
npx create-dml-vitewind my-app

Or Install Globally
npm install -g create-dml-vitewind
create-dml-vitewind my-app

🧩 What It Does Automatically

When you run the command, it:

Creates a React + Vite project using the latest template.

Installs TailwindCSS, PostCSS, Autoprefixer, and @tailwindcss/vite.

Updates your vite.config.js with Tailwind integration:

import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})


Adds Tailwind directives to your CSS file:

@tailwind base;
@tailwind components;
@tailwind utilities;


Imports your Tailwind CSS into main.jsx automatically.

Prints a clean “Next Steps” guide once the setup is done.

📂 Folder Structure

After running the command, your new project will look like this:

my-app/
├── node_modules/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
├── index.html
├── package.json
├── vite.config.js
└── tailwind.config.js (optional in latest versions)

🧠 Why Use This?

✅ Saves 10–15 minutes of manual setup
✅ Works with the latest Tailwind and Vite versions
✅ Lightweight and clean — only what you need
✅ Fully open-source and customizable
✅ Made by DML.DEV for speed and simplicity

🧰 Requirements

Node.js v16+

npm v8+

🛠 Commands

After project creation:

cd my-app
npm run dev


Then visit:
👉 http://localhost:5173/

👨‍💻 Author

Adegboyega Adedamola Isreal (DML.DEV)
📧 ayomikunadegboyega@gmail.com

🌐 adedamola-isreal-portfolio.netlify.app

💻 GitHub: @DML-DEV

📜 License

This project is licensed under the MIT License — you’re free to use, modify, and share.

⭐ Support

If you like this CLI tool, please star the repo on GitHub 🌟
and share with other developers who love React + Tailwind + Vite!