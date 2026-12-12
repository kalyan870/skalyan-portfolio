# Contributing

This is a personal portfolio repository. Suggestions and bug reports are welcome through GitHub Issues.

## Before opening a pull request

1. Keep claims, project details, and technologies consistent with the linked source repositories and project PDFs.
2. For changes to the editable site, work in `source/`, then run:

   ```bash
   npm ci
   npm run build
   ```

3. For documentation, screenshots, résumé, or published-bundle changes, run the repository audit from the root:

   ```bash
   node scripts/audit-portfolio.mjs
   ```

4. Update relevant README or project documentation links when files move.
5. Never commit credentials, `.env` files, provider configuration, private data, or generated dependency/build folders.

The GitHub Actions workflow runs the source build and repository audit for pushes and pull requests.
