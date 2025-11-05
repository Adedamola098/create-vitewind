#!/usr/bin/env node

import { execSync } from "child_process";
import fs from "fs";
import path from "path";

const projectName = process.argv[2];
if (!projectName) {
  console.error("❌ Please provide a project name. Example: npx reactwind-setup my-app");
  process.exit(1);
}

const projectPath = path.join(process.cwd(), projectName);

try {
  console.log(`🚀 Creating new React + Vite project: ${projectName}...\n`);
  execSync(`npm create vite@latest ${projectName} -- --template react`, { stdio: "inherit" });

  process.chdir(projectPath);

  console.log("\n📦 Installing TailwindCSS and dependencies...\n");
  execSync("npm install tailwindcss @tailwindcss/vite", { stdio: "inherit" });

  console.log("\n⚙️ Configuring Vite and Tailwind...\n");

  // ✅ Update vite.config.js
  const viteConfig = `import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
});
`;
  fs.writeFileSync(path.join(projectPath, "vite.config.js"), viteConfig);

  // ✅ Update index.css to use new Tailwind import
  const srcDir = path.join(projectPath, "src");
  const cssPath = path.join(srcDir, "index.css");
  fs.writeFileSync(cssPath, `@import "tailwindcss";`);

  // ✅ Ensure CSS is imported in main.jsx
  const mainPath = path.join(srcDir, "main.jsx");
  let mainContent = fs.readFileSync(mainPath, "utf-8");
  if (!mainContent.includes(`import './index.css'`)) {
    mainContent = `import './index.css';\n` + mainContent;
    fs.writeFileSync(mainPath, mainContent);
  }

  // ✅ Add a test component to confirm Tailwind works
  const appPath = path.join(srcDir, "App.jsx");
  const appContent = `export default function App() {
  return (
    <div className="flex items-center justify-center h-screen bg-gray-900 text-white text-3xl font-bold">
      TailwindCSS + Vite + React 🚀
    </div>
  );
}
`;
  fs.writeFileSync(appPath, appContent);

  console.log("\n✅ Setup complete!");
  console.log(`\nNext steps:
  cd ${projectName}
  npm run dev\n`);
} catch (err) {
  console.error("❌ Something went wrong:", err.message);
}
