/* Reycon blog - posts.js
   This is the ONLY file you edit to publish something.

   To add a post, copy a whole block { ... } below, paste it at the top of the
   list (right after the opening [ ), change the fields, and keep the comma
   after the closing } so the blocks stay separated.

   id     A short unique name in lowercase letters, numbers and dashes, e.g.
          "on-time". It becomes the post's web address and is what responses are
          attached to, so NEVER change it after people have responded.
   date   "YYYY-MM-DD" or "YYYY-MM-DD HH:MM" (24 hour clock).
   title  Optional. Leave it out (or write "") for a short note without a title.
   text   Your writing, between the backticks ` `.

   How to format the text:
   - A blank line starts a new paragraph.
   - **bold**   *italic*   [link text](https://example.com)
   - A line starting with "> " becomes a quotation.
   - A line with only --- becomes a horizontal rule.
   - Apostrophes and "quotes" are fine. Just do not type a backtick, a backslash,
     or the two characters ${ inside the text, because they break the file.
*/

var POSTS = [

  {
    id: "welcome",
    date: "2026-12-14 19:35",
    title: "Welcome",
    text: `Hello, and welcome to my corner of the internet.

This is where I will keep my writings and philosophical essays. Some will be long, some will be a single thought.

> Replace this first post with your own words, or delete the whole block.

Under every post there is a **Responses** link. Anyone with a free GitHub account can reply there.`
  }

];
