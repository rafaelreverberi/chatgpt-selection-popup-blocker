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
targets the menu's dedicated selection anchor rather than translated text.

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

ChatGPT renders the selection toolbar as a direct child of `<body>` and assigns
it the dedicated CSS anchor `--targeted-action-selection`. The userscript adds
one CSS rule at `document-start` that hides only that anchored element. This
keeps the implementation small and avoids observing or modifying conversation
content.

## Verification

Version 1.0.0 was checked against the live ChatGPT interface in Brave. The
selector matched exactly one visible element containing the three selection
actions, while the browser's text selection remained intact.

Run the local validation with:

```sh
npm test
```

## License

MIT — see [LICENSE](./LICENSE).
