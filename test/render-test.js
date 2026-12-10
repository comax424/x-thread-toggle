// Smoke test: runs the real code of thread-toggle.js with a minimal DOM stand-in.
// Usage: node test/render-test.js   (renders a sample post in several languages and clicks Reply/Repost,
//        then loads a reply whose children X partly holds back as "probable spam", with the setting on and off,
//        and checks that X's own copy of a reply is hidden only while the same reply is open in the thread view)
const fs = require('fs');
const dir = process.argv[2] || require('path').join(__dirname, '..');
const label = process.argv[3] || 'render';
class El {
  constructor(tag) { this.tagName = tag; this.children = []; this._text = ''; this.dataset = {}; this.style = {}; this.listeners = {};
    const cls = new Set(); this.classList = { toggle: (c, on) => (on ? cls.add(c) : cls.delete(c)), contains: (c) => cls.has(c) }; }
  set textContent(v) { this._text = String(v); this.children = []; }
  get textContent() { return this._text + this.children.map((c) => (typeof c === 'string' ? c : c.textContent)).join(''); }
  append(...n) { this.children.push(...n); }
  replaceChildren(...n) { this.children = n; }
  addEventListener(ev, fn) { (this.listeners[ev] ||= []).push(fn); }
  click() { for (const fn of this.listeners.click || []) fn({ stopPropagation() {} }); }
  get firstChild() { return this.children[0]; }
  get lastChild() { return this.children.at(-1); }
  replaceWith() {} focus() {} setAttribute() {} cloneNode() { return new El(this.tagName); }
  find(pred) { for (const c of this.children) { if (typeof c === 'string') continue; if (pred(c)) return c; const r = c.find(pred); if (r) return r; } }
}
globalThis.window = globalThis;
globalThis.document = { createElement: (t) => new El(t), querySelector: () => null, querySelectorAll: () => [], documentElement: { dataset: {}, lang: 'de' },
  addEventListener() {}, cookie: '' }; // ohne echte X-Beiträge auf der Seite nutzt renderTweet die einfache Darstellung
globalThis.addEventListener = () => {};
globalThis.XMLHttpRequest = class { open() {} setRequestHeader() {} addEventListener() {} };
globalThis.MutationObserver = class { observe() {} };
globalThis.requestAnimationFrame = () => {}; globalThis.location = { pathname: '/', origin: 'https://x.com' };
eval(fs.readFileSync(dir + '/i18n.js', 'utf8'));
const src = fs.readFileSync(dir + '/thread-toggle.js', 'utf8').replace(/\}\)\(\);\s*$/, 'globalThis.__x = { renderTweet, createNode, hideNativeDuplicates, parseReplies };\n})();');
eval(src);
const tweet = { rest_id: '1', views: { count: '1234' },
  core: { user_results: { result: { core: { name: 'Test', screen_name: 'test' }, avatar: { image_url: 'a.jpg' } } } },
  legacy: { created_at: 'Sat Nov 01 10:00:00 +0000 2026', full_text: '@x Hallo Welt', display_text_range: [3, 13], entities: { urls: [], media: [] },
    reply_count: 2, retweet_count: 1, favorite_count: 5, bookmark_count: 0, favorited: false, retweeted: false, bookmarked: false } };
for (const lang of ['de', 'en', 'pl', 'el']) {
  document.documentElement.lang = lang;
  try {
    const card = __x.renderTweet(tweet);
    const btn = (cls) => card.find((e) => e.tagName === 'button' && e.className.includes(cls));
    btn('xtt-reply').click();
    const placeholder = card.find((e) => e.tagName === 'textarea')?.placeholder;
    btn('xtt-retweet').click();
    const menu = card.find((e) => e.className === 'xtt-menu')?.textContent;
    console.log(`${label} ${lang}: OK | reply box: "${placeholder}" | repost menu: "${menu}"`);
  } catch (e) { console.log(`${label} ${lang}: FAILED → ${e.message}`); process.exitCode = 1; }
}

// "Probable spam": X returns reply A, holds B and C back behind "ShowMoreThreads" cursors
const reply = (id) => ({ ...tweet, rest_id: id,
  legacy: { ...tweet.legacy, full_text: 'reply ' + id, display_text_range: [0, 7], in_reply_to_status_id_str: '100', reply_count: 0 } });
const page = (ids, cursors) => ({ data: { threaded_conversation_with_injections_v2: { instructions: [{ entries: [
  ...ids.map((id) => ({ entryId: 'conversationthread-' + id, content: { entryType: 'TimelineTimelineModule',
    items: [{ item: { itemContent: { itemType: 'TimelineTweet', tweet_results: { result: { __typename: 'Tweet', ...reply(id) } } } } }] } })),
  ...cursors.map(([cursorType, value]) => ({ entryId: 'cursor-' + value, content: { entryType: 'TimelineTimelineCursor', cursorType, value } })),
] }] } } });
const pages = { '': page(['A'], [['ShowMoreThreads', 'S1']]), S1: page(['B'], [['ShowMoreThreads', 'S2']]), S2: page(['C'], []) };
globalThis.fetch = async (url) => {
  const v = JSON.parse(new URL(url).searchParams.get('variables'));
  return { status: 200, ok: true, headers: { get: () => '250' }, json: async () => pages[v.cursor || ''] };
};
const xhr = new XMLHttpRequest(); // lets the extension learn the TweetDetail request like on x.com
xhr.open('GET', 'https://x.com/i/api/graphql/q/TweetDetail?variables=%7B%7D&features=%7B%7D');
xhr.setRequestHeader('authorization', 'test');
const collect = (el, cls, out = []) => { for (const c of el.children) if (typeof c !== 'string') { if (c.className === cls) out.push(c); collect(c, cls, out); } return out; };
(async () => {
  document.documentElement.lang = 'en';
  for (const [setting, expected, loadMore] of [['1', 'A,B,C', false], ['0', 'A', true]]) {
    document.documentElement.dataset.xttShowSpam = setting;
    const node = __x.createNode('100', 3);
    await node.load();
    const got = collect(node.el, 'xtt-text').map((e) => e.textContent.replace('reply ', '')).join(',');
    const hasMore = collect(node.el, 'xtt-toggle').some((b) => b.textContent === 'Load more replies');
    const ok = got === expected && hasMore === loadMore;
    console.log(`${label} spam ${setting === '1' ? 'on ' : 'off'}: ${ok ? 'OK' : 'FAILED'} | replies: ${got} | load-more button: ${hasMore}`);
    if (!ok) process.exitCode = 1;
  }

  // Duplicates: X itself shows reply 201 right below its parent, the thread view shows 201 as well
  const card = __x.renderTweet(reply('201'));
  if (card.dataset.tid !== '201') { console.log(`${label} duplicates: FAILED | card without tweet id`); process.exitCode = 1; }
  const nativeCell = (id) => {
    const cell = { dataset: {}, matches: () => false };
    cell.article = { dataset: {}, closest: (s) => (s === '.xtt-thread' ? null : cell),
      querySelector: () => ({ closest: () => ({ getAttribute: () => `/user/status/${id}` }) }) };
    cell.querySelector = () => cell.article;
    return cell;
  };
  const cells = [nativeCell('201'), nativeCell('202')];
  const treeCards = [{ dataset: { tid: '201' }, offsetParent: {} }];
  const realQuery = document.querySelectorAll;
  document.querySelectorAll = (s) => (s === '.xtt-replies [data-tid]' ? treeCards
    : s === '[data-xtt-dup]' ? cells.filter((c) => 'xttDup' in c.dataset)
    : s.startsWith('article') ? cells.map((c) => c.article) : []);
  const state = () => cells.map((c) => ('xttDup' in c.dataset ? 'hidden' : 'shown')).join('/');
  __x.hideNativeDuplicates(); const open = state();              // 201 open in the thread view
  treeCards[0].offsetParent = null; __x.hideNativeDuplicates(); const closed = state(); // collapsed
  treeCards[0].offsetParent = {}; __x.hideNativeDuplicates();
  cells[0].article = nativeCell('203').article; __x.hideNativeDuplicates(); const reused = state(); // X reuses the cell for 203
  document.querySelectorAll = realQuery;
  const dupOk = open === 'hidden/shown' && closed === 'shown/shown' && reused === 'shown/shown';
  console.log(`${label} duplicates: ${dupOk ? 'OK' : 'FAILED'} | open: ${open} | collapsed: ${closed} | cell reused: ${reused}`);
  if (!dupOk) process.exitCode = 1;

  // X' neuer Web-Client x-web: anderes Antwortschema (entry_id, content.content, cursor_type, details/counts)
  const xweb = { data: { threaded_conversation_with_injections_v2: { instructions: [{ __typename: 'TimelineAddEntries', entries: [
    { entry_id: 'conversationthread-301', content: { __typename: 'TimelineTimelineModule', items: [{ entry_id: 'x', item: { content: {
      __typename: 'TimelineTweet', tweet_results: { result: { __typename: 'Tweet', rest_id: '301', reply_to_results: { rest_id: '100' },
        core: tweet.core, details: { full_text: 'neu 301', created_at_ms: 1765400000000, display_text_range: [0, 7] },
        counts: { reply_count: 4, favorite_count: 7 }, perspective: { favorited: true }, url_entities: [], media_entities2: [] } } } } }] } },
    { entry_id: 'cursor-bottom-1', content: { __typename: 'TimelineTimelineCursor', cursor_type: 'Bottom', value: 'C1' } },
  ] }] } } };
  const parsed = __x.parseReplies(xweb, '100');
  const t = parsed.replies[0];
  const xwebOk = parsed.replies.length === 1 && parsed.cursor === 'C1' && t.legacy.full_text === 'neu 301'
    && t.legacy.reply_count === 4 && t.legacy.favorited === true && !!__x.renderTweet(t).dataset.tid;
  console.log(`${label} x-web schema: ${xwebOk ? 'OK' : 'FAILED'} | replies: ${parsed.replies.length} | cursor: ${parsed.cursor}`);
  if (!xwebOk) process.exitCode = 1;
})();
