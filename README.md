# dispel.cloud public site

This repository is the static public layer for `dispel.cloud`, prepared for Hostinger Premium Web Hosting.

The authenticated CaseVault/Cortex workspace remains on a Node.js application runtime. Public pilot and sign-in links intentionally leave this static site and open that workspace.

## Refresh the static package

1. Build the adjacent `casevault` repository with `npm run build`.
2. Run `npm run sync` here.
3. Run `npm run check` and test both `/` and `/sample/` in a static web server.
4. Commit the generated HTML and `_next/static` assets so Hostinger can deploy them without a build step.

Set `DISPEL_WORKSPACE_ORIGIN` when syncing to change the destination of application links.

## Hostinger deployment

Deploy the `main` branch to an empty `public_html` directory using hPanel's Git deployment. Keep the previous site available until the temporary Hostinger URL and final custom domain both pass validation.
