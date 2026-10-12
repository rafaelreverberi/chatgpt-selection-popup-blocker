# ChatGPT Selection Popup Blocker

A tiny Tampermonkey userscript that hides ChatGPT's floating action menu when
you select text in a conversation.

The text selection itself still works, so you can highlight and copy text as
usual. No other ChatGPT controls or page elements are changed.

## What it removes

The menu containing actions such as:

- **Ask ChatGPT**
- **Write**
- **Share selection**

Button labels vary with the ChatGPT interface language. The script therefore
targets the menu's selection anchor or dedicated floating portal structure
rather than translated text.

## Install

### From this private repository

1. Install [Tampermonkey](https://www.tampermonkey.net/) in Brave.
2. While signed in to GitHub, open
   [`chatgpt-selection-popup-blocker.user.js`](./chatgpt-selection-popup-blocker.user.js).
3. Click **Raw**. Tampermonkey should open its installation screen.
4. Click **Install**, then reload ChatGPT.

If Brave downloads the file instead, open Tampermonkey's dashboard, choose
**Utilities**, and import the downloaded `.user.js` file.

## Updating

Open the latest `.user.js` file from this repository and click **Raw** again.
Tampermonkey will offer to replace the installed version when the version number
has changed.

## Compatibility

- Brave Browser
- Tampermonkey 5.x
- `https://chatgpt.com/*`
- Legacy `https://chat.openai.com/*` URLs

## How it works

The userscript adds one CSS rule at `document-start`. It supports both the
original `--targeted-action-selection` anchor and the October 2026 interface's
body-level `contents` portal. The newer selector requires the floating menu's
pointer-event classes, clamped horizontal positioning, upward translation, and
presentation wrapper with a direct button child. It does not depend on language
or generated class names and does not observe or modify conversation content.

If ChatGPT changes that structure again, the selector may need another update.

## Verification

Version 1.1.0 was checked against the live German ChatGPT interface in Brave on
2026-10-12. The old selector matched zero elements; the new selector matched
exactly one selection popup. With the updated CSS, the popup was hidden while
text selection and the composer remained available. See the release notes for
validation details.

Run the local validation with:

```sh
npm test
```

## License

MIT — see [LICENSE](./LICENSE).
