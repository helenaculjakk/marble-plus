# MaRBLe+ website

The website of MaRBLe+, the Maastricht University student science journal.
It is a plain website: just HTML, CSS and a little JavaScript. No special
software is needed. Open `index.html` in any browser to see it.

## What is in this folder

```
marble-plus/
├── index.html          The page itself: all the text and the order of the sections
├── css/                How the page looks
│   ├── theme.css       Colours, fonts and sizes. Change a colour here and it changes everywhere
│   ├── base.css        Default look of text, headings, links and images
│   ├── components.css  Small pieces: buttons, topic buttons, article cards, and the animations
│   └── sections.css    Layout of each part of the page, plus the phone and tablet versions
├── js/                 What the page does when you click or scroll
│   ├── menu.js         Opens and closes the menu on phones
│   ├── topics.js       The topic buttons that filter the articles
│   └── animations.js   Fade-ins while scrolling, and the shadow on the top bar
└── img/                All pictures (logos and article images)
```

**HTML** is the content (words, pictures, links). **CSS** is the styling
(colours, sizes, layout). **JavaScript** adds behaviour (clicks, animations).

## The page, top to bottom

`index.html` is split into six parts, each marked with a comment like
`<!-- ===== 3. ARTICLES ===== -->`:

1. **Header**: logo and menu, stays at the top while scrolling
2. **Hero**: the big welcome title
3. **Articles**: topic buttons and article cards
4. **How to get published**: the five steps
5. **Write for us**: the dark blue band asking students to submit
6. **Footer**: links and social media at the bottom

## Common changes

**Change some text:** open `index.html`, find the text, type the new text.
Leave the `<tags>` around it as they are.

**Add an article:** in `index.html`, under part 3, copy a whole block from
`<a class="card"` down to its closing `</a>`, paste it, then change:
- the picture (`src="img/..."`, put the image file in the `img` folder) and its description (`alt="..."`)
- the topic label, the title (`<h3>`) and the short description (`<p>`)
- `data-topics="..."`: the topics this article belongs to, separated by `|`.
  Use exactly the same names as on the topic buttons, so the filter finds it.

**Change the topic label colour on a card:** use `card-topic--mustard`,
`card-topic--green` or `card-topic--navy` in the label's `class`.

**Animations:** buttons, cards and topic buttons press in when tapped,
the logo floats gently, and sections fade up as you scroll. If someone has
turned off animations on their phone or computer, the site respects that
and shows everything still.

**After changing a CSS or JS file:** in `index.html`, raise the number
after `?v=` on the `<link>` and `<script>` lines (for example `?v=3` to `?v=4`).
That makes visitors' browsers load the new version instead of an old saved copy.

**Change a colour:** open `css/theme.css` and change the colour code, for
example `--navy: #3A4072;`.

## Putting changes online

The site is hosted with GitHub Pages from the `marble-plus` repository.
Upload the changed files to the repository (keep the same folders) and the
live site updates by itself within a minute or two.
