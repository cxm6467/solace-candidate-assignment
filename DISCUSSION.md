Things I would add with more time:

- Further normalize the data model with dedicated tables for specialties and degrees.
- Introduce a tenant-specific admin portal to manage which specialties and degrees are available.
- Keep the global list of possible degrees static, while allowing each tenant to configure which ones are selectable.
- Adopt [Atomic Design](https://atomicdesign.bradfrost.com/table-of-contents/) to better structure and scale the component library and declutter page.tsx.
- Use [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/) to standardize commit messages and improve changelog generation.
- Set up [Husky](https://typicode.github.io/husky/) for pre-commit hooks running linting, tests, and type/build checks.
- Add a basic CI/CD pipeline for automated testing, linting, and deployments.
- Implement unit tests with [Jest](https://jestjs.io/) for key components, hooks, and API handlers.
- Centralize UI constants and theming (e.g., `CHIP_FONT_SIZE` from `page.tsx:195`) into a shared theme configuration.
- Add [localization](https://www.i18next.com/) support to enable internationalization and future multi-language support.
- Properly implement Delete/Update of CRUD. Added Create.
