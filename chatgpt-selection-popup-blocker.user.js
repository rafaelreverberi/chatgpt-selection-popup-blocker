// ==UserScript==
// @name         ChatGPT Selection Popup Blocker
// @namespace    https://github.com/rafaelreverberi/chatgpt-selection-popup-blocker
// @version      1.1.1
// @description  Hides only ChatGPT's floating action menu for selected text.
// @author       Rafael Reverberi
// @match        https://chatgpt.com/*
// @match        https://chat.openai.com/*
// @run-at       document-start
// @grant        GM_addStyle
// ==/UserScript==

(function () {
    'use strict';

    const menuButtons = ':has(> div[role="presentation"].pointer-events-auto > button)';

    const selectionMenuSelector = [
        'body > div[style*="--targeted-action-selection"]',
        // The current portal has a dedicated stacking class. Its position
        // changes with the selection and available viewport space.
        'body > div.contents > div.fixed.pointer-events-none.z-floating-chat-annotation' +
            menuButtons,
        // Keep the October 2026 portal for older interface variants.
        'body > div.contents > div.fixed.pointer-events-none.w-max.z-50' +
            '[style*="translateX(clamp("][style*="translateY(-100%)"]' +
            menuButtons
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
