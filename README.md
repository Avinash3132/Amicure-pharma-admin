# Amicure Pharma Admin

This repository contains the Amicure private admin portal, its Node.js API and the shared contracts it uses. It was extracted from [Amicure-pharma at aa0804e](https://github.com/Avinash3132/Amicure-pharma/commit/aa0804eab4116fa8407713fa46cec05febce8528).

## Run the V4 training portal

With Node.js 22 and npm installed, run these commands from the repository root.

```sh
npm ci
npm run demo:admin:v4
```

Open http://localhost:5176/healthcare/community. Sign in with the training email, password and rotating authenticator code printed by the terminal. The demo uses an ephemeral local MongoDB replica set and simulated partner events. The first run downloads a MongoDB binary unless one is already configured.

## Admin operations

- [Core admin and private API](docs/admin/README.md)
- [V3 healthcare operations](docs/admin/V3.md)
- [V4 emergency and community workflow](docs/v4/ADMIN.md)
- [Shared V4 contract and integration limits](docs/v4/CONTRACT.md)

Run `npm run build` to compile the shared package, server and admin app. The shared server includes domain logic used by other portals. The private API entry point is `npm run dev:admin-api`. See the [admin runbook](docs/admin/RUNBOOK.md) for deployment configuration.
