import {test} from 'node:test';
import assert from 'node:assert/strict';
import {wrapPlainText} from '../src/js/utils/quick-word-wrap.mjs';
test('wraps text and keeps explicit blank lines',()=>assert.deepEqual(wrapPlainText('hello world\n\nabc',5,s=>s.length),['hello','world','','abc']));
test('splits long tokens without dropping characters',()=>assert.equal(wrapPlainText('abcdefghij',3,s=>s.length).join(''),'abcdefghij'));
