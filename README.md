# WebHub Apps

Static landing page. Run `python3 -m http.server 3000` from this folder and visit http://localhost:3000. No build or package installation is required.

Edit the founder’s note and app announcements in index.html. The optional ambient audio is synthesized in the browser. All visual assets are bundled locally.

## Boreallis, the floating agent

`boreallis.js` adds the customer service agent to the page. Her answers come from Claude through `api/agent.mjs`, a small server function that keeps the AI key private.

- **Her facts** are in `api/_business.mjs`. Edit that file to change what she knows. Only write what any visitor may read.
- **Her key** goes in Vercel, under the `webhub-apps` project's environment variables, as `ANTHROPIC_API_KEY`. Never put it in a file here. Redeploy after adding it.
- **Without a key** she says she isn't connected yet.

The page works on a plain local server, but her answers need Vercel. The master copy of her files is in https://github.com/nickz872/Boreallis.

## Boreallis page

`boreallis/index.html` is her landing page at `/boreallis/`. The beta offer (free for the first 5 businesses) is written in that file and in `api/_business.mjs`, so change both together. Beta requests go to contact@webhubapps.com.

## Team

The homepage includes all seven profiles in the `#team` section of `index.html`. The former `/team` address forwards to that section and preserves links to individual profiles. The profile picker uses the names and icons on the cards. Layout, controls and the optional WebGL transition live in `team/team.css`, `team/team.js` and `team/universe.js`.

## The new site (in progress)

The next version of the site is being built in `web/` with Next.js, one milestone at a time. See `docs/ROADMAP.md`. Until it is ready, the live site is still the static files in this folder, and `vercel.json` sends visitors who type a `/web/` or `/docs/` address back to the homepage, so the new app's source files aren't shown on the live site.

## Author

Created by [Nicolas Zapater-Lamadrid](https://www.webhubapps.com/nicolas-zapater-lamadrid/), founder of WebHub Apps.
