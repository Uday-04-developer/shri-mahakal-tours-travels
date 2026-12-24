# Shri Mahakal Tours & Travels

Public site: Vite + React.

Staff booking data uses Cloudflare Pages Functions and D1. The browser never talks to D1. Local binding, migrations, and API notes: [docs/cloudflare-d1.md](docs/cloudflare-d1.md). First owner setup and staff accounts: [docs/staff-login.md](docs/staff-login.md). Signed-in staff month calendar and bookings: [docs/staff-calendar.md](docs/staff-calendar.md). Driver phone book: [docs/staff-drivers.md](docs/staff-drivers.md). CSV export and previous-year cleanup: [docs/staff-export.md](docs/staff-export.md).

## React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
