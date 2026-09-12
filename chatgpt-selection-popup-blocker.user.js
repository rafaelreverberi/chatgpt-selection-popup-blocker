// ==UserScript==
// @name         ChatGPT Selection Popup Blocker
// @namespace    https://github.com/rafaelreverberi/chatgpt-selection-popup-blocker
// @version      1.0.0
// @description  Hides only ChatGPT's floating action menu for selected text.
// @author       Rafael Reverberi
// @match        https://chatgpt.com/*
// @match        https://chat.openai.com/*
// @run-at       document-start
// @grant        GM_addStyle
// ==/UserScript==

(function () {
    'use strict';

    const selectionMenuSelector =
        'body > div[style*="--targeted-action-selection"]';

    const css = `${selectionMenuSelector} {
        display: none !important;
    }`;

    if (typeof GM_addStyle === 'function') {
        GM_addStyle(css);
        return;
    }

    // Fallback for userscript managers that do not provide GM_addStyle.
    const style = document.createElement('style');
    style.id = 'chatgpt-selection-popup-blocker';
    style.textContent = css;
    (document.head || document.documentElement).appendChild(style);
})();
