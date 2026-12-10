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

const vm = require('node:vm');

function injectedCSS() {
    let css;
    vm.runInNewContext(script, { GM_addStyle: value => { css = value; } });
    return css;
}

test('injects all supported selection toolbar selectors in one CSS rule', () => {
    const css = injectedCSS();
    assert.match(css, /body > div\.contents > div\.fixed\.pointer-events-none\.w-max\.z-50/);
    assert.ok(css.includes('[style*="translateX(clamp("][style*="translateY(-100%)"]'));
    assert.ok(css.includes(
        'body > div.contents > div.fixed.pointer-events-none.z-floating-chat-annotation' +
        ':has(> div[role="presentation"].pointer-events-auto > button),\n'
    ));
    assert.match(css, /display: none !important/);
});

test('fallback installs the same CSS without GM_addStyle, including before head exists', () => {
    for (const hasHead of [true, false]) {
        const appended = [];
        const target = { appendChild: style => appended.push(style) };
        vm.runInNewContext(script, {
            document: {
                head: hasHead ? target : null,
                documentElement: target,
                createElement: tag => ({ tag })
            }
        });
        assert.equal(appended.length, 1);
        assert.equal(appended[0].tag, 'style');
        assert.equal(appended[0].id, 'chatgpt-selection-popup-blocker');
        assert.equal(appended[0].textContent, injectedCSS());
    }
});

test('package version agrees with userscript metadata', () => {
    const pkg = JSON.parse(fs.readFileSync(path.join(__dirname, '..', 'package.json'), 'utf8'));
    assert.equal(script.match(/@version\s+(\S+)/)[1], pkg.version);
});
