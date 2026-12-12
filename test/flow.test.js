import test from 'node:test';
import assert from 'node:assert/strict';
import {canAdvance,checklist} from '../src/flow.js';
test('intro and dossier can advance',()=>{assert.equal(canAdvance(0,[]),true);assert.equal(canAdvance(1,[]),true);});
test('all checks required',()=>{assert.equal(canAdvance(2,[]),false);assert.equal(canAdvance(2,[true,true,false]),false);assert.equal(canAdvance(2,checklist.map(()=>true)),true);});
test('final stage cannot advance',()=>assert.equal(canAdvance(3,[true,true,true]),false));
