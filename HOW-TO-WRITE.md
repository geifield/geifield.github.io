# How to write a post

Posts are plain text files written in **Markdown** — a simple way to add formatting with symbols.

## The easy way: from your web browser

1. Go to your repository on GitHub.
2. Click into the `posts` folder, then into **`weeknotes`** or **`blog`**.
3. Click **Add file → Create new file**.
4. Name the file with the date and a short title, using dashes instead of spaces:
   `2027-01-08-week-4.md`
   (The date in the name is the post's date. The rest becomes its web address.)
5. Paste in this template and fill it in:

```
---
title: "Weeknote 4: Getting into a rhythm"
summary: One sentence shown on the list pages.
---

Write your post here.

## A heading

- A bullet point
- Another one
```

6. Click **Commit changes…**, then **Commit changes** again. That's "save and publish".
7. After a minute or two, your post is live.

To **edit or delete** a post later, open its file on GitHub and click the ✏️ pencil (edit) or the `…` menu (delete).

## Markdown cheat sheet

| You type | You get |
|---|---|
| `**bold**` | **bold** |
| `*italic*` | *italic* |
| `[link text](https://example.com)` | a link |
| `## Heading` | a section heading |
| `- item` | a bullet point |
| `1. item` | a numbered list |
| `> quote` | a quote |
| a blank line | a new paragraph |

## Adding a picture

1. Open the `images` folder on GitHub, click **Add file → Upload files**, and drop your picture in. Keep names simple, e.g. `my-desk.jpg`.
2. In your post, write:
   `![A description of the picture](/images/my-desk.jpg)`

(The description helps people using screen readers — say what's in the picture.)

## Drafts

Add `draft: true` between the `---` lines to keep a post off the live site until it's ready. Remember: drafts are still visible to anyone looking at your repository on GitHub.

## Weeknote tips

- Keep them short. Ten minutes on a Friday is plenty.
- A simple shape: **what I did**, **what I learned**, **what's next**.
- Write about your work, not confidential details of your employer.
