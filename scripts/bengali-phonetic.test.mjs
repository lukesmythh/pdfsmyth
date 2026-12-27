import assert from 'node:assert/strict';
import { test } from 'node:test';
import { transliterateBengali } from '../src/js/editcore/avro-phonetic.js';
for (const [input,expected] of [['ami','আমি'],['bangla','বাংলা'],['amar nam','আমার নাম'],['shikkha','শিক্ষা'],['123','১২৩']]) test(`Phonetic input: ${input}`,()=>assert.equal(transliterateBengali(input),expected));

import { bengaliCandidates } from '../src/js/editcore/bengali-candidates.js';
test('suggestions preserve the existing default transliteration',()=>{for(const raw of ['ami','bangla','amar','shikkha','123'])assert.equal(bengaliCandidates(raw)[0],transliterateBengali(raw));});
test('suggestions offer curated alternatives without duplicate or unsafe entries',()=>{const options=bengaliCandidates('shob');assert.ok(options.includes('সব'));assert.equal(new Set(options).size,options.length);assert.deepEqual(bengaliCandidates('<script>'),[]);assert.deepEqual(bengaliCandidates(''),[]);});
