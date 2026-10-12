// ==UserScript==
// @name         ChatGPT Selection Popup Blocker
// @namespace    https://github.com/rafaelreverberi/chatgpt-selection-popup-blocker
// @version      1.1.0
// @description  Hides only ChatGPT's floating action menu for selected text.
// @author       Rafael Reverberi
// @match        https://chatgpt.com/*
// @match        https://chat.openai.com/*
// @run-at       document-start
// @grant        GM_addStyle
// ==/UserScript==

(function () {
    'use strict';

    // Keep the original anchor for older ChatGPT interfaces.
    // The October 2026 UI uses a body-level portal with a clamped position
    // above the selection. Match its structure, never translated button text.
    const selectionMenuSelector = [
        'body > div[style*="--targeted-action-selection"]',
        'body > div.contents > div.fixed.pointer-events-none.w-max.z-50' +
            '[style*="translateX(clamp("][style*="translateY(-100%)"]' +
            ':has(> div[role="presentation"].pointer-events-auto > button)'
    ].join(',\n');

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
