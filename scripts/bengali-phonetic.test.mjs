import assert from 'node:assert/strict';
import { test } from 'node:test';
import { transliterateBengali } from '../src/js/editcore/avro-phonetic.js';
for (const [input,expected] of [['ami','আমি'],['bangla','বাংলা'],['amar nam','আমার নাম'],['shikkha','শিক্ষা'],['123','১২৩']]) test(`Phonetic input: ${input}`,()=>assert.equal(transliterateBengali(input),expected));
