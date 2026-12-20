# Publishing and deployment

CI runs on pushes and pull requests. It checks types, tests, CSS and formatting, then installs the packed plugin into a clean Docusaurus classic site. It builds the fixture, checks the comparison route and navigation in Chromium, and builds the demo using the same tarball. The CI run attaches that tarball as the `verified-package` artifact.

The release and Pages workflows require a public repository.

## GitHub Pages setup

In the standalone repository's **Settings → Pages**, choose **GitHub Actions** as the source. Restrict its `github-pages` environment to the `main` branch in **Settings → Environments**. To deploy, manually run **Deploy demo to GitHub Pages** from `main`. Open the URL reported by the deployment job to see the live site. The demo builds for [the repository subpath](https://zinok.github.io/docusaurus-plugin-openapi-diff/). [GitHub Pages workflow documentation](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages)

## npm setup

1. In GitHub, create the `npm-publish` environment. Allow deployments from `main` only and configure required reviewers. GitHub pauses the publish job for approval after package verification.
2. Check whether `docusaurus-plugin-openapi-diff` exists on npm and whether you have publishing access. Trusted publishing is configured on an existing package. If the name is available and the package has yet to be created, a maintainer must publish the first version manually with npm two-factor authentication. Use the `verified-package` tarball from CI for the tagged commit, inspect it with `npm publish ./package.tgz --access public --dry-run` and use the exact same tarball for `npm publish ./package.tgz --access public` after approval. For this bootstrap release, create a GitHub release from the existing `v<version>` tag, paste the matching changelog section, and attach the exact tarball already published. Use the same GitHub release steps to recover if npm already has the version and the GitHub release is missing. Check the registry version and tarball integrity before using this recovery path. If another owner controls the name, resolve ownership or select another name before publishing.
3. In the npm package's **Settings → Trusted publishing**, add a GitHub Actions publisher for owner `zinok`, repository `docusaurus-plugin-openapi-diff`, workflow `release.yml`, and environment `npm-publish`. Enable `npm publish`. Complete the first OIDC publish within two days of saving this configuration. The job uses npm's OIDC authentication on a GitHub-hosted runner. [npm trusted publishing](https://docs.npmjs.com/trusted-publishers/)

## Release an existing package

1. Bump the root version and lockfile. Add the release notes to `CHANGELOG.md` under a heading such as `## [0.2.0] - 2026-12-19`.
2. Merge to `main`, wait for CI, and confirm the version is available to publish. Push a matching `v<version>` tag on that commit. While that commit is the head of `main`, manually run **Release** from `main` with the version number and approve the `npm-publish` job after verification. The workflow checks that the tag resolves to the dispatched commit and the package version and changelog agree.
3. The workflow publishes the verified tarball to npm and creates a GitHub release with the matching changelog section and tarball. If the GitHub release step fails after a successful publish, rerun failed jobs so the publish job remains complete.
