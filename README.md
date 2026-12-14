# Reycon blog: setup and daily use

A plain static blog. No build tools, no accounts besides GitHub.

Files:

- `index.html`, `style.css`, `script.js`: the page itself. Leave these alone unless you want to change the look.
- `config.js`: blog name, tagline, "About" text, and the responses settings. Edit once.
- `posts.js`: **your writings. This is the only file you edit to publish.**

## 1. Put it online with GitHub Pages

1. Create a GitHub account. Your username appears in the web address (`username.github.io`) and on your GitHub profile. If you want the blog to stay under the name Reycon, consider a username like `reycon`. Turn on two-factor authentication: whoever controls this account controls who can post.
2. Create a new repository. Name it `username.github.io` (your blog then lives at `https://username.github.io`), or give it any other name (then it lives at `https://username.github.io/name`). It must be **Public**.
3. In the repository, click **Add file > Upload files**, drag in the files from this folder (not the folder itself), and click **Commit changes**.
4. Go to **Settings > Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, branch **main**, folder **/ (root)**, and press Save. After a minute or two the address appears at the top of that page.

## 2. Switch on responses (about 5 minutes, once)

Responses use **giscus**, which stores replies as GitHub Discussions in your repository. Free, no ads, and nothing to host.

1. In your repository: **Settings > General > Features**, tick **Discussions**.
2. Open **Discussions**, then the pencil icon next to Categories, and create a category named `Responses` with the format **Announcement**. This way only you and giscus can create threads; visitors can only reply inside them.
3. Install the giscus app on your repository: https://github.com/apps/giscus
4. Open https://giscus.app, type your repository as `username/repository`, choose the `Responses` category, and keep the mapping on "Discussion title contains a specific term". Scroll down to the generated script: copy `data-repo-id` and `data-category-id`.
5. Open `config.js` on GitHub (pencil icon) and fill in `repo`, `repoId` and `categoryId`. Commit.

Good to know:

- Visitors need a free GitHub account to respond, and their GitHub name is shown next to their reply.
- You moderate in the Discussions tab: you can delete any reply there.
- Only one Responses box is open at a time on the page; that is a giscus limitation.

## 3. Publishing a post

1. In the repository, click `posts.js`, then the pencil icon.
2. Copy a whole `{ ... }` block, paste it at the top of the list, and fill in `id`, `date`, `title` and `text` (the instructions are at the top of the file). Keep the comma after each block.
3. Click **Commit changes**. The post is live about a minute later.

Writing tips:

- Blank line = new paragraph. `**bold**`, `*italic*`, `[text](https://link)`, and `> ` at the start of a line for a quotation.
- Do not type a backtick, a backslash, or `${` inside a post's text.
- Never change a post's `id` after it has responses; the responses are attached to it.
- If the site ever shows no posts at all, `posts.js` has a typo (usually a missing comma between blocks, or one of the forbidden characters). GitHub keeps the history of the file, so you can undo the last change.
- Long posts show as a short excerpt on the home page with a "Read the rest" link. The date of each post links to its own page, which you can share.

## 4. Changing things

- Name, tagline, About text: `config.js`.
- Colors, fonts, widths: `style.css` (colors are plain hex codes like `#24324f`).
