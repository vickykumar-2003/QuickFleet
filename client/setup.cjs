const fs = require('fs');
const path = require('path');

const tailwindConfig = `/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}`;

const postcssConfig = `export default {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
}`;

const indexHtml = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>QuickFleet - Delivery Management</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.jsx"></script>
  </body>
</html>`;

const mainJsx = `import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)`;

const appJsx = `import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import PublicPage from './pages/PublicPage';
import DashboardPlaceholder from './pages/DashboardPlaceholder';
import Login from './pages/Login';
import Register from './pages/Register';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route element={<MainLayout />}>
           <Route path="/dashboard" element={<DashboardPlaceholder role="Customer" />} />
           <Route path="/driver/dashboard" element={<DashboardPlaceholder role="Driver" />} />
           <Route path="/admin/dashboard" element={<DashboardPlaceholder role="Admin" />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
`;

const indexCss = `@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  body {
    @apply bg-gray-50 text-gray-900;
  }
}
`;

const ensureDir = (dirPath) => {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
};

fs.writeFileSync('tailwind.config.js', tailwindConfig, 'utf8');
fs.writeFileSync('postcss.config.js', postcssConfig, 'utf8');
fs.writeFileSync('index.html', indexHtml, 'utf8');

ensureDir('src');
ensureDir('src/layouts');
ensureDir('src/pages');
ensureDir('src/components');

fs.writeFileSync('src/main.jsx', mainJsx, 'utf8');
fs.writeFileSync('src/App.jsx', appJsx, 'utf8');
fs.writeFileSync('src/index.css', indexCss, 'utf8');

console.log("All files created successfully with UTF-8.");
