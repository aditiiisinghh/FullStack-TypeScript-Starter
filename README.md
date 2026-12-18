# FullStack TypeScript Starter

A typed React and Express starter with a MongoDB-backed notes example.

## Getting started

Prerequisites include Node.js 22 and a local MongoDB instance. Run the following from the repository root.

```sh
npm install
cp .env.example .env
npm run dev
```

## Usage

Start a local MongoDB instance first. Open the Vite URL printed in the terminal. Create and delete notes through the UI. The API listens on port 3002 by default. This local demo has no user accounts.

## Architecture

shared/ holds the Zod schema and types. server/ contains routes and the MongoDB adapter. src/ contains the React UI and API client. tests/ covers the schema and HTTP routes.

## Verification

```sh
npm test
npm run build
```

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for local checks and issue guidance.

## License and attribution

Code is available under the [MIT License](LICENSE). Dependencies retain their respective licenses. This is an independent educational implementation by Aditi Singh.
