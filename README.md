<div id="top-header" style="with:100%;height:auto;text-align:right;">
    <img src="./public/dev/pr-banner-long.png">
</div>

# Social Feed - React

![Assessment Only](https://img.shields.io/badge/purpose-assessment-blue)
![In Development](https://img.shields.io/badge/status-in--development-orange)

> **⚠️ Disclaimer:**
> This repository is for **assessment purposes only**. It is **not intended for production or real-world deployment**.

> **Note:** This project is currently in active development and is **not yet fully ready for evaluation**.

## Platform Requirements

You can run this project locally on your machine, or use the [Docker Platform for Nginx + Node.js 25](https://github.com/pabloripoll/platform-docker-nginx-nodejs-25) for containerized development and deployment.

- **Local Setup:** Node.js >= 25.x, npm >= 10.x recommended
- **Containerized Setup:** Compatible with [docker-platform-nginx-nodejs-25](https://github.com/pabloripoll/platform-docker-nginx-nodejs-25)

Refer to the linked Docker Platform repository for detailed setup and orchestration instructions.

## Related Repositories for REST API

- **Laravel 12**: [social-feed-apirest-jwt-nginx-php-postgres-laravel-12](https://github.com/pabloripoll/social-feed-apirest-jwt-nginx-php-postgres-laravel-12)
- **Symfony 7**: [...soon](./)
- **Go - Fiber**: [...soon](./)

## Features

- [Vite](https://vite.dev/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Bootstrap 5](https://getbootstrap.com/docs/5.0/examples/)
- [Font Awesome](https://fontawesome.com/search?o=r)

Packages installed *(commands executed during project's setup - do not execute them)*
```bash
$ make apirest-ssh # access into container
/var/www $ npm create vite@latest ./ -- --template react-swc

> npx
> create-vite ./ --template react-swc

│
◇  Use Vite 8 beta (Experimental)?:
│  No
│
◆  Install with npm and start now?
│  ○ Yes / ● No # <- DO NOT RUN THE APPLICATION!!! Continue with the installation of the minimum packages needed
└...
/var/www $ npm install react-router-dom # Sometimes this package is not fully updated from NPM and requires audit fix --force
/var/www $ npm install --save-dev @types/react-router-dom # as it's TS project
/var/www $ npm install bootstrap
/var/www $ npm install @fortawesome/fontawesome-free
/var/www $ npm audit fix --force
/var/www $ npm audit
found 0 vulnerabilities # this is why is not convinient to run the application yet

/var/www $ npm install -g typescript
/var/www $ npm install @types/node --save-dev # OR: npm install @types/node --save-dev --legacy-peer-deps
```
<br>

## Serving Project

- [Vite/CRA Dev Server](#serve-dev)
- [Production: Deploy as Static Files (for any true static hosting)](#serve-static)
- [Production: Build and Serve SPA with Node.js (on port 8080)](#serve-spa)
<br><br>

## <a id="serve-dev"></a>Vite/CRA Dev Server

To have the project continuously in dev mode, there is a Supervisord service at `./platform/nginx-nodejs/docker/config/supervisor/conf.d/dev.conf`
```bash
[program:dev]
command=npm run dev
directory=/var/www/
stdout_logfile=/dev/stdout
stdout_logfile_maxbytes=0
stderr_logfile=/dev/stderr
stderr_logfile_maxbytes=0
autorestart=true
startretries=3
```

Define the port to run dev
```bash
VITE_PORT=3000
VITE_API_URL=http://192.168.1.41:7501 # Also you can set the API service
```

`./webapp/vite.config.ts`
```ts
import { defineConfig, loadEnv } from 'vite';
import type { UserConfigExport, ConfigEnv } from 'vite';
import react from '@vitejs/plugin-react'

export default ({ mode }: ConfigEnv): UserConfigExport => {
  // Load env file based on `mode` in the current process cwd.
  // Set the third parameter to '' to load all env vars, not just VITE_*
  const env = loadEnv(mode, process.cwd(), '')

  return defineConfig({
    plugins: [react()],
    server: {
      host: true,
      port: parseInt(env.VITE_PORT ?? '') || 5173,
    },
  })
}
```
<br>

## <a id="serve-static"></a>Production: Deploy as Static Files (for any true static hosting)

Build the app
```bash
$ npm run build
```

For **Vite**, this creates a `dist/` directory containing static files (index.html, JS, CSS, assets). For **Create React App**, this creates a `build/` directory.

### Deploy the content of dist/ or build/ as static files

#### Nginx/Apache:
- Copy everything from `dist/` (or `build/`) to your web server’s document root.
- Make sure SPA fallback is set up (see below).

#### Netlify/Vercel/Cloudflare Pages:
- Set the publish directory to `dist/` (Vite) or `build/` (CRA) in your project settings.
- Netlify and Vercel auto-detect SPAs and handle routing for you.

#### S3/CloudFront:
- Upload all files in `dist/` or `build/` to the S3 bucket.
- Set bucket to host a static website, with index document as index.html, and error document as index.html (for SPA routing).

#### GitHub Pages:
- Push contents of `dist/` or `build/` to the branch you serve from (often gh-pages).

### SPA Routing Fallback per Platform

NGINX
```bash
location / {
  try_files $uri $uri/ /index.html;
}
```

Apache / Httpd
```bash
RewriteEngine On
RewriteBase /
RewriteRule ^index\.html$ - [L]
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d
RewriteRule . /index.html [L]
```

Netlify: Add a _redirects file in your build output:
```bash
/*    /index.html   200
```

S3/CloudFront:
- In "Static website hosting" settings, set Error document to index.html.


### Summary
1. Run npm run build
2. Upload/copy everything from `dist/` or `build/` to your static host’s web root.
3. Make sure SPA routing fallback is set up.
<br><br>

## <a id="serve-spa"></a>Production: Build and Serve SPA with Node.js (on port 8080)

To serve a built SPA with Node.js *(for example, using serve)*, add serve to the project
```bash
$ sudo npm install -g serve # install serve globally
$ which serve
# output
/usr/local/bin/serve
```

Build the SPA - This creates a dist (Vite) or build (CRA) folder
```bash
$ npm run build
```

To have the project continuously in dev mode, there is a Supervisord service at `./platform/nginx-nodejs/docker/config/supervisor/conf.d/dev.conf`
```bash
[program:dev]
command=/usr/local/bin/serve -s dist -l 8080 # dist or build - depends on the project's folder
directory=/var/www/
stdout_logfile=/dev/stdout
stdout_logfile_maxbytes=0
stderr_logfile=/dev/stderr
stderr_logfile_maxbytes=0
autorestart=true
startretries=3
```

Restart the SPA Supervisord service
```bash
$ sudo supervisorctl restart spa
```
<br>

## ESLint

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

<!-- FOOTER -->
<br>

---

<br>

- [GO TOP ⮙](#top-header)

<div style="with:100%;height:auto;text-align:right;">
    <img src="./public/dev/pr-banner-long.png">
</div>