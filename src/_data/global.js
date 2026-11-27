const crypto = require('crypto');
workspace student$ npm install --save-dev --save-exact pagefind@1.2.0
npm WARN idealTree Removing dependencies.pagefind in favor of devDependencies.pagefind
npm WARN EBADENGINE Unsupported engine {
npm WARN EBADENGINE   package: 'sprucecss-eleventy-documentation-template@1.2.0',
npm WARN EBADENGINE   required: { node: '^18.12', npm: '^9.2', yarn: 'please-use-npm' },
npm WARN EBADENGINE   current: { node: 'v20.11.0', npm: '10.2.4' }
npm WARN EBADENGINE }

added 1 package, removed 2 packages, changed 1 package, and audited 653 packages in 3s

190 packages are looking for funding
  run `npm fund` for details

41 vulnerabilities (13 moderate, 24 high, 4 critical)

To address issues that do not require attention, run:
  npm audit fix

To address all issues (including breaking changes), run:
  npm audit fix --force

Run `npm audit` for details.
workspace student$ npm ls pagefind
sprucecss-eleventy-documentation-template@1.2.0 /workspace
└── pagefind@1.2.0

workspace student$ npm run prod

> sprucecss-eleventy-documentation-template@1.2.0 prod
> npm-run-all delete:dist eleventy:prod sass:prod


> sprucecss-eleventy-documentation-template@1.2.0 delete:dist
> del-cli --force _site


> sprucecss-eleventy-documentation-template@1.2.0 eleventy:prod
> npx eleventy --output=_site

(node:15456) Warning: Using deprecated markdown-it-anchor permalink option, see https://github.com/valeriangalliat/markdown-it-anchor#permalinks
(Use `node --trace-warnings ...` to show where the warning was created)
[11ty] Writing _site/getting-started/index.html from ./src/posts/getting-started/getting-started.md (njk)
[11ty] Writing _site/contribute/index.html from ./src/posts/contribute/contribute.md (njk)
[11ty] Writing _site/index.html from ./src/index.md (njk)
[11ty] Writing _site/changelog/index.html from ./src/changelog.md (njk)
[11ty] Writing _site/getting-started/content-management/index.html from ./src/posts/getting-started/posts/content-management.md (njk)
[11ty] Writing _site/getting-started/introduction/index.html from ./src/posts/getting-started/posts/introduction.md (njk)
[11ty] Writing _site/contribute/introduction/index.html from ./src/posts/contribute/posts/Introduction.md (njk)
[11ty] Writing _site/getting-started/features/index.html from ./src/posts/getting-started/posts/features.md (njk)
[11ty] Writing _site/getting-started/setup/index.html from ./src/posts/getting-started/posts/setup.md (njk)
[11ty] Writing _site/getting-started/structure/index.html from ./src/posts/getting-started/posts/structure.md (njk)
!! Found references to a /_pagefind/ resource, running in pre-1.0 compatibility mode.
1 configuration warning(s):

The `source` option is deprecated as of Pagefind 1.0. The `source` option has been renamed to `site`:

cli:    --site
config: site
env:    PAGEFIND_SITE
└─ "The location of your built static website"



Warning: Running in pre-1.0 compatibility mode.
Pagefind 1.0 changes the default output directory from /_pagefind/ to /pagefind/
but references to the /_pagefind/ URL were found on your site, and the output directory is unconfigured.
To preserve your setup, the search files have been written twice, to both /_pagefind/ and /pagefind/

To remove this warning, either update your script and style references to the new `/pagefind/` URL
or run Pagefind with `--output-subdir _pagefind` to ensure pre-1.0 behaviour
[11ty] Copied 28 files / Wrote 10 files in 1.11 seconds (111.0ms each, v2.0.1)

> sprucecss-eleventy-documentation-template@1.2.0 sass:prod
> sass --load-path=node_modules --no-source-map --style=compressed src/scss:src/css

workspace student$ 
module.exports = {
  random() {
    return crypto.randomUUID();
  },
  year() {
    const date = new Date();
    return date.getFullYear();
  },
};
