# My website

A simple personal site for **weeknotes** and **blog posts**, hosted free on GitHub Pages.

## Getting it online (one-time setup, about 15 minutes)

1. **Make a free GitHub account** at <https://github.com/signup>. Your username becomes part of your web address, so choose one you're happy with.
2. **Create a repository** (a folder on GitHub that holds your site): go to <https://github.com/new>.
   - Repository name: `YOUR-USERNAME.github.io` (exactly your username, then `.github.io`). This gives you the address `https://YOUR-USERNAME.github.io`.
   - Leave it **Public** (free hosting needs this) and don't tick any of the "Add a README" boxes.
   - Click **Create repository**.
3. **Upload the files** (Claude can do this step for you — or see "Uploading by hand" below).
4. **Turn on publishing**: in your repository, go to **Settings → Pages**, and under **Source** choose **GitHub Actions**.
5. Wait 1–2 minutes, then visit `https://YOUR-USERNAME.github.io`. 🎉

## Personalise it

Edit `_data/site.json` to put your name and a one-line description. Edit `about.md` to write about yourself.

## Writing and publishing

See **HOW-TO-WRITE.md**. In short: add a file to `posts/weeknotes/` or `posts/blog/`, save it, and the site updates itself within a couple of minutes.

## Good to know

- **Everything in the repository is public**, including drafts. Don't put anything private or confidential about your employer here — check your workplace's social media policy too.
- The **Actions** tab on GitHub shows each publish. A green tick means it worked; a red cross means something went wrong (usually a typo at the top of a post).
- People can follow your posts in a feed reader at `/feed.xml`.

## Uploading by hand (if not using Claude)

On your new empty repository page, click **uploading an existing file**, then drag in everything from this folder **except** the `node_modules`, `_site` and `.claude` folders. Click **Commit changes**.

## For the curious

The site is built with [Eleventy](https://www.11ty.dev/). To preview it on your own computer, install [Node.js](https://nodejs.org/), then run `npm install` once and `npm start`, and open <http://localhost:8080>.
