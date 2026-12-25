# WebHub Apps

Static landing page. Run `python3 -m http.server 3000` from this folder and visit http://localhost:3000. No build or package installation is required.

Edit the founder’s note and app announcements in index.html. The optional ambient audio is synthesized in the browser. All visual assets are bundled locally.

## Boreallis, the floating agent

`boreallis.js` adds the customer service agent to the page. Her replies are samples until you connect your API in `getReply()` near the top of that file. Her source repo is https://github.com/nickz872/Boreallis.

## Team
The homepage links to /team. The seven profiles live in team/index.html. The profile picker uses the names and icons on those cards. Styles, carousel controls and the optional WebGL transition live in team/team.css, team/team.js and team/universe.js. The site shares its local font and brand mark across pages.
