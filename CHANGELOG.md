# Changelog

All notable changes to this project are documented in this file.
The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.5.3] - 2026-12-11

Same code as 1.5.2. The version number is for the submission to addons.mozilla.org, because Mozilla accepts every
version number only once and 1.5.2 went to the signed Firefox file of the GitHub release. No GitHub release.

### Changed

- Add-on listing (`amo-metadata.json`): release notes for the fix, line numbers in the review notes.

## [1.5.2] - 2026-12-11

### Fixed

- Automatic expansion did nothing with X's new web app on many posts: it waits until X shows the opened post, and it
  recognised that only by a link ending exactly in the post's ID, which many posts there do not have (only links to
  its analytics, quotes or edit history). Any link to the post now counts.
- Automatic expansion could stay stopped for good with X's new web app: the remaining request quota is no longer
  updated by X's own page loads there, so a low value stayed after X's 15-minute window had reset. The extension now
  also notes when the window ends (`x-rate-limit-reset`) and ignores the old value afterwards.

## [1.5.1] - 2026-12-11

Same code as 1.5.0. The version number is for the submission to addons.mozilla.org, because Mozilla accepts every
version number only once and 1.5.0 went to the signed Firefox file of the GitHub release. No GitHub release.

### Changed

- Add-on listing (`amo-metadata.json`): review notes, release notes and privacy text describe the support for X's new
  web app (requests also to api.x.com).

## [1.5.0] - 2026-12-10

### Added

- Support for X's new web app (“x-web”), which X has been rolling out since December 2026 and with which the extension
  stopped working (no buttons, no automatic expansion). The previous web app keeps working as before.
  - Replies are loaded with the same `TweetDetail` query; its ID and X's public web token are read from X's code,
    because the new web app loads conversations on X's server and sends no request the extension could observe.
  - Posts and buttons are recognised by the new page structure (`data-href`, `data-engagement-action`), including rows
    in which X shows a reply and a reply to it together.
  - Like, repost and bookmark go through the new web app's own request handling, which adds the device-bound signature
    X now requires for these actions. Reply, quote and follow open X's own view of the post or profile.
  - The profile card loads accounts with the new web app's `UserByScreenName` query.
  - “Widen middle column” works with the new layout.
- Render test: a reply in the new web app's format.

### Known limitations with the new web app

- Simple post layout (no ⋯ menu, no Grok button); X's “Show probable spam” button is not clicked automatically.

## [1.4.1] - 2026-11-10

Same features as 1.4.0.

### Fixed

- The release contains the Mozilla-signed Firefox file again. Release 1.4.0 had none, because its version number was
  used for the submission to addons.mozilla.org; from now on every release includes a Firefox file.
- README: Firefox installation by clicking the file in the latest release, and how Firefox updates.
- The render test runs again with 1.4.0's code (it was missing `addEventListener` and used an outdated selector).

## [1.4.0] - 2026-11-10

### Changed

- Posts in the thread view look and work like X's own: each one is built from a copy of a real X reply on the page
  (avatar, name with X's emoji images and verification badge, @handle, relative time such as “8 min”, Grok button,
  ⋯ button, action bar with X's icons, colors and hover effects, X's font size setting). @mentions, #hashtags and
  $cashtags are linked. Clicking a post opens it; links navigate inside X's app, so expanded threads are still there
  after going back. If no X reply is on the page, the previous simple layout is used.

### Added

- Grok button (“Explain this post”): opens X's Grok side panel for the post, like X's own button.
- ⋯ menu with X's entries, texts and icons: follow/unfollow, add/remove from Lists (X's dialog), mute/unmute,
  mute this conversation, block/unblock (with X's confirmation), view post engagements, embed post (publish.x.com),
  report post (X's report dialog), report illegal content in the EU, and Community Notes where X offers them.
- Repost and share buttons open a menu like X's (repost/undo, quote; copy link).
- Profile card in the thread view, built like X's own card: hovering over a name or avatar for half a second shows
  avatar, name, verification check, “Follows you”, bio (with expanded links), following and followers, “Followed by …”
  with the avatars of accounts you follow, a follow button with X's states (Follow, Follow back, Following → Unfollow,
  Pending; unfollowing and discarding a follow request ask first) and “Profile summary”, which opens Grok with the
  account's @handle in X's Grok side panel. Like X, the card loads the account (`UserByScreenName`) and the accounts you know
  (`friends/following/list`) once per account and page view. It follows X's light, dim or dark theme, closes when the
  mouse leaves it or the page scrolls, and opens above the name when there is no room below.

## [1.3.2] - 2026-11-09

### Changed

- Renamed to “Thread View for X (unofficial)” (in all 28 localized names; Irish and Maltese use English) so the name
  describes what the extension does for X and says that it is not a product of X Corp.

### Added

- The settings popup shows the extension's name and current version at the top.
- `amo-metadata.json` and `./sign-firefox.sh listed`: submits a version for public listing on addons.mozilla.org,
  with summary, description, category, license and notes for Mozilla's reviewers.

## [1.3.0] - 2026-11-09

### Added

- Firefox support (Firefox 142 or later). The release contains a Mozilla-signed `.xpi` that is not listed on
  addons.mozilla.org. The extension's code is the same as in 1.2.1.
- `build.sh` builds the Chrome ZIP and the Firefox package from a git ref. For Firefox it adds the add-on ID,
  the minimum version and the data collection declaration (`none`) to `manifest.json`.
- Extension icon: a small reply tree (three indented replies with avatars) instead of the browser's default
  puzzle piece or letter. The source is `icons/icon.svg`.

### Fixed

- README: the privacy section mentioned two settings; there are three.

## [1.2.1] - 2026-11-09

### Fixed

- A reply could appear twice: once indented in the expanded thread view and once more below it, because X itself
  sometimes shows a reply to a reply right underneath as a conversation chain. While a reply is open in the thread
  view, X's own copy of it is now hidden; collapsing the thread view shows it again. Cells that X reuses for other
  posts are re-checked every time, so nothing else stays hidden.

## [1.2.0] - 2026-11-01

### Added

- New setting “Automatically show replies X hides as ‘probable spam’” (on by default):
  - clicks X's own “Show probable spam” button at the end of a post's replies, at most 10 times per post;
  - the thread view follows X's `ShowMoreThreads` cursor and loads replies held back as probable spam,
    at most 3 extra pages per reply. Before, such replies showed up as “No visible replies”.
  - Both respect the reserve for X's rate limit. Setting texts in all 29 languages.
- The extension now also reads the remaining request count from X's own conversation requests.
- Smoke test covers loading replies held back as probable spam, with the setting on and off.

## [1.1.1] - 2026-11-01

### Fixed

- Expanding a thread failed with “t is not a function” for every post (regression in 1.1.0): the translation
  helper shared its name with the post variable in the action bar. The helper is now called `msg`.

### Added

- English README (German version moved to `README.de.md`), privacy notice and disclaimer of affiliation with X Corp.
- This changelog.
- Security policy (`SECURITY.md`) with private vulnerability reporting.

## [1.1.0] - 2026-10-31

### Added

- Support for 29 European languages: the 24 official EU languages plus Norwegian, Ukrainian, Russian, Turkish and Catalan.
  In-page texts follow the language set in X, the popup follows the browser language; English is the fallback.
- Localized extension name and description (`_locales/`).

### Changed

- The expand button now reads “Show replies (N)” instead of a pluralized count.
- Dates and numbers are formatted in the selected language.

## [1.0.0] - 2026-10-31

### Added

- Button below every reply on a post page that expands and collapses all replies underneath as a nested thread.
- Optional automatic expansion when opening a post, with a per-post request budget and a reserve for X's own rate limit.
- Reading view with reply, repost/quote, like, views, bookmark and share actions; name and avatar link to the profile.
- Optional wider middle column (1000 px) on large windows; 16 px indentation per level.

[Unreleased]: https://github.com/comax424/x-thread-toggle/compare/v1.5.3...HEAD
[1.5.3]: https://github.com/comax424/x-thread-toggle/compare/v1.5.2...v1.5.3
[1.5.2]: https://github.com/comax424/x-thread-toggle/compare/v1.5.1...v1.5.2
[1.5.1]: https://github.com/comax424/x-thread-toggle/compare/v1.5.0...v1.5.1
[1.5.0]: https://github.com/comax424/x-thread-toggle/compare/v1.4.1...v1.5.0
[1.4.1]: https://github.com/comax424/x-thread-toggle/compare/v1.4.0...v1.4.1
[1.4.0]: https://github.com/comax424/x-thread-toggle/compare/v1.3.2...v1.4.0
[1.3.2]: https://github.com/comax424/x-thread-toggle/compare/v1.3.0...v1.3.2
[1.3.0]: https://github.com/comax424/x-thread-toggle/compare/v1.2.1...v1.3.0
[1.2.1]: https://github.com/comax424/x-thread-toggle/compare/v1.2.0...v1.2.1
[1.2.0]: https://github.com/comax424/x-thread-toggle/compare/v1.1.1...v1.2.0
[1.1.1]: https://github.com/comax424/x-thread-toggle/compare/v1.1.0...v1.1.1
[1.1.0]: https://github.com/comax424/x-thread-toggle/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/comax424/x-thread-toggle/releases/tag/v1.0.0
