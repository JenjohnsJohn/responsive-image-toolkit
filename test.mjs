import assert from 'node:assert/strict';
import * as api from './src/index.mjs';
assert.equal(api.srcset('tea',[640,320,640]),'tea-320.webp 320w, tea-640.webp 640w');
assert.throws(()=>api.srcset('tea',[0]));
