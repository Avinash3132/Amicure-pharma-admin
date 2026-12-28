# Amicure Pharma Admin

The private admin web app for Amicure Pharma. It includes pharmacy and catalog management, order and payment review, audit and access controls, V3 healthcare operations, and the V4 emergency and community pilot. The shared API and database are maintained in the [platform repository](https://github.com/Avinash3132/Amicure-pharma/tree/aa0804eab4116fa8407713fa46cec05febce8528).

## Build

Use Node.js 22.13 or later. From the root of this repository run:

```sh
npm ci
npm run build
```

The web bundle is written to `apps/admin/dist`. For development, run `npm run dev`. The dev server forwards admin requests to `http://127.0.0.1:4001`. Set `ADMIN_API_TARGET` to use another private API. Keep access to the deployed frontend and API behind the configured private ingress.

## Run the local V4 demo

The demo serves this checkout's UI and uses the platform's Express API, synthetic fixtures, and an ephemeral MongoDB replica set. For a fresh setup, prepare the compatible platform checkout in a sibling directory once:

```sh
git clone --branch feature/private-admin-portal https://github.com/Avinash3132/Amicure-pharma.git ../Amicure-pharma
git -C ../Amicure-pharma checkout aa0804eab4116fa8407713fa46cec05febce8528
npm --prefix ../Amicure-pharma ci
npm --prefix ../Amicure-pharma run build:shared
```

If you already have that version set up elsewhere, set `AMICURE_PLATFORM_DIR` to its directory. From the admin repository run:

```sh
npm run demo:admin:v4
```

Open http://localhost:5176/healthcare/community and sign in with the email, password and rotating authenticator code printed by the terminal. MongoDB downloads on the first run. Stopping the demo discards the training data. Use `npm run demo:admin:v3` for the earlier healthcare workflow.

## Verification and operations

After building, install Chromium with `npx playwright-core install chromium` or set `PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH` to a compatible executable. Run the following browser tests one at a time. The V3 and V4 tests need the platform checkout described above.

```sh
npm run test:admin:browser
npm run test:admin:v3:browser
npm run test:admin:v4:browser
```

- [Core admin features and access controls](https://github.com/Avinash3132/Amicure-pharma/blob/aa0804eab4116fa8407713fa46cec05febce8528/docs/admin/README.md)
- [V3 healthcare operations](https://github.com/Avinash3132/Amicure-pharma/blob/aa0804eab4116fa8407713fa46cec05febce8528/docs/admin/V3.md)
- [V4 emergency and community walkthrough](https://github.com/Avinash3132/Amicure-pharma/blob/aa0804eab4116fa8407713fa46cec05febce8528/docs/v4/ADMIN.md)
- [Deployment runbook](https://github.com/Avinash3132/Amicure-pharma/blob/aa0804eab4116fa8407713fa46cec05febce8528/docs/admin/RUNBOOK.md)
