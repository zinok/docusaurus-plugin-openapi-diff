# Contributing

Use Node.js 24 or later. From a checkout of the repository, install dependencies and run the checks.

```bash
npm ci
npm run typecheck
npm test
npm run lint:css
npm run format:check
```

For changes to packaging, routing, or the comparison page, also run the [classic subpath fixture](fixtures/classic-subpath/README.md).

```bash
bash fixtures/classic-subpath/verify.sh
```

Use the [demo site](demo/) to try the comparison page locally. Keep pull requests focused and describe how you verified the change. For comparison bugs, include minimal OpenAPI examples with synthetic data and identify the expected changes between versions.

Maintainers can find publishing steps in the [release guide](RELEASE.md).
