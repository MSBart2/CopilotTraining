/*
  Shared HTML template generator for native decks (index.html & notes.html).
  Eliminates duplicate boilerplate HTML files across tech-talks/ and workshop/.
*/

const esc = (s) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export function extractDeckMeta(slidesSource, fallbackTitle) {
  const titleMatch = slidesSource.match(/\bmeta:\s*\{[\s\S]*?\btitle:\s*(['"`])((?:\\.|(?!\1).)*)\1/);
  const subMatch = slidesSource.match(/\bmeta:\s*\{[\s\S]*?\b(?:subtitle|description):\s*(['"`])((?:\\.|(?!\1).)*)\1/);
  return {
    title: titleMatch ? titleMatch[2].replace(/\\(['"`])/g, '$1') : fallbackTitle,
    description: subMatch ? subMatch[2].replace(/\\(['"`])/g, '$1') : fallbackTitle,
  };
}

export function renderDeckHtml({ category, slug, title, description, slidesFile, scenesFile, cssFile }) {
  const isWorkshop = category === 'workshop';
  const bodyCls = isWorkshop ? 'deck workshop' : 'deck';
  const extraCss = isWorkshop ? '\n  <link rel="stylesheet" href="../../native/workshop.css">' : '';
  const deckCss = cssFile ? `\n  <link rel="stylesheet" href="${esc(cssFile)}">` : '';
  const extraJs = isWorkshop ? '\n  <script src="../../native/workshop.js"></script>' : '';
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <link rel="icon" href="../sdp-logo.png">
  <link rel="stylesheet" href="../../native/theme.css">
  <link rel="stylesheet" href="../../native/frames.css">
  <link rel="stylesheet" href="../../native/patterns.css">${extraCss}${deckCss}
</head>
<body class="${bodyCls}">
  <main id="deck" class="deck-root" aria-live="polite"></main>
  <noscript><p style="padding:40px">This deck needs JavaScript. Enable JavaScript to view ${esc(title)}.</p></noscript>
  <script src="../../native/kit.js"></script>
  <script src="../../native/frames.js"></script>
  <script src="../../native/patterns.js"></script>${extraJs}
  <script src="${esc(slidesFile)}"></script>
  <script src="${esc(scenesFile)}"></script>
  <script src="../../native/engine.js"></script>
</body>
</html>
`;
}

export function renderNotesHtml({ category, slug, title, slidesFile, scenesFile, cssFile }) {
  const isWorkshop = category === 'workshop';
  const bodyCls = isWorkshop ? 'notes workshop' : 'notes';
  const heading = isWorkshop ? `${title} · Facilitator notes` : `${title} · Speaker notes`;
  const extraCss = isWorkshop ? '\n  <link rel="stylesheet" href="../../native/workshop.css">' : '';
  const deckCss = cssFile ? `\n  <link rel="stylesheet" href="${esc(cssFile)}">` : '';
  const extraJs = isWorkshop ? '\n  <script src="../../native/workshop.js"></script>' : '';
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(heading)}</title>
  <link rel="icon" href="../sdp-logo.png">
  <link rel="stylesheet" href="../../native/theme.css">
  <link rel="stylesheet" href="../../native/frames.css">
  <link rel="stylesheet" href="../../native/patterns.css">${extraCss}${deckCss}
</head>
<body class="${bodyCls}">
  <header class="intro">
    <h1>${esc(heading)}</h1>
    <p id="notes-summary"></p>
    <div id="notes-brief" class="brief"></div>
    <p><a href="index.html">Open the deck</a> · press <kbd>N</kbd> in the deck to open this page beside it.</p>
    <div class="controls">
      <label><input type="checkbox" id="follow" checked> Follow the deck</label>
      <label><input type="checkbox" id="hide-previews"> Hide slide previews</label>
    </div>
  </header>
  <main id="notes"></main>
  <script src="../../native/kit.js"></script>
  <script src="../../native/frames.js"></script>
  <script src="../../native/patterns.js"></script>${extraJs}
  <script src="${esc(slidesFile)}"></script>
  <script src="${esc(scenesFile)}"></script>
  <script src="../../native/engine.js"></script>
</body>
</html>
`;
}
