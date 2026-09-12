const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const assert = require('node:assert/strict');

const script = fs.readFileSync(
    path.join(__dirname, '..', 'chatgpt-selection-popup-blocker.user.js'),
    'utf8'
);

test('contains valid userscript metadata for ChatGPT', () => {
    assert.match(script, /\/\/ ==UserScript==/);
    assert.match(script, /@match\s+https:\/\/chatgpt\.com\/\*/);
    assert.match(script, /@run-at\s+document-start/);
});

test('targets only the dedicated selection toolbar anchor', () => {
    assert.match(
        script,
        /body > div\[style\*="--targeted-action-selection"\]/
    );
    assert.doesNotMatch(script, /querySelectorAll|MutationObserver|innerText/);
});
