# Changes Made

## Navbar Navigation Cleanup
- Removed dead navigation links to **Learn** and **Contact** pages which did not exist in the routing configuration.
- Kept the functional **Shop** link and the cart/account icons.
- This prevents broken navigation and improves user experience.

## TypeScript Configuration Fix
- Updated `apps/web/tsconfig.json` to resolve a deprecation warning for the `baseUrl` option.
- Added the `ignoreDeprecations` compiler option set to `"6.0"` (as required by the warning) and adjusted the configuration to the current Vite bundler mode.
- Ensures the project builds without TypeScript deprecation errors.

## Why These Changes Were Required
- **User Experience:** Removing non‑existent routes eliminates 404 errors when users click on navigation items.
- **Developer Experience:** Fixing the TypeScript warning prevents build interruptions and aligns the project with upcoming TypeScript versions.

These updates have been tested locally by running the development server; the navigation now only includes valid routes and the TypeScript compiler reports no deprecation warnings.