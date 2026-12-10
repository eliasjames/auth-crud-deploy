# npm Supply Chain Security Checklist

## Todo

### CI/CD hardening

- Use `npm ci` (not `npm install`) in CI/CD — fails if lockfile is out of sync
- Enable `--audit` in CI and fail the build on high/critical findings

### Supply chain tooling

- **Socket.dev** — scans for suspicious package behavior (typosquatting, malicious installs,
  obfuscated code). Has a GitHub Action and CLI (`npx socket`). Highest ROI.
- **Snyk** or **Dependabot** — automated vuln PRs
- **Renovate** with `minimumReleaseAge` to avoid installing packages within 3 days of release:
  ```json
  { "packageRules": [{ "minimumReleaseAge": "3 days" }] }
  ```

### Dependency hygiene

- Minimize dependencies — every transitive dep is an attack surface
- Prefer packages with low dep counts (check on npmgraph.js.org)
- Use `npx` for one-off tools instead of installing globally

### Integrity & provenance

- Enable npm provenance for your own packages (`npm publish --provenance`)
- Check if packages have provenance attestations on npmjs.com

### Org-level controls

- Enable npm 2FA for publishing
- Use npm Organizations with granular publish permissions
- Pin `engines` in `package.json` to prevent running on unexpected Node versions
- Consider an internal registry (Verdaccio, GitHub Packages, Artifactory) as a proxy

---

## Done

### `.npmrc` hardening

```ini
ignore-scripts=true   # Don't run arbitrary scripts on install (biggest win)
save-exact=true       # Require exact versions (no ^ or ~ drift)
registry=https://registry.npmjs.org/  # Lock down registry to avoid DNS hijacking
strict-ssl=true
```

Native addons that legitimately need postinstall scripts are approved via `allowScripts`
in `package.json` (npm 11+): `esbuild`, `fsevents`, `vue-demi`.

### Lockfile committed

`package-lock.json` is committed — pins the full dependency tree with integrity hashes.

### `tar` high-severity fix

Resolved via `"overrides": { "tar": "^8.0.2" }` in `package.json`, forcing tar 8.x
even though `@mapbox/node-pre-gyp@2.0.3` pins to `^7.4.0`.

### Known accepted vulnerabilities

| Package | Severity | Chain | Why accepted |
|---------|----------|-------|--------------|
| minimatch 7–11.x | moderate | nuxt → nitropack → archiver → readdir-glob → minimatch | Fixing requires downgrading nuxt to 4.6.3 (breaking). Build-time only. Re-evaluate when nuxt >4.7.x ships a nitropack update. |
| readdir-glob / archiver | moderate | Same chain as above | Same rationale. |
