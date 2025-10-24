import { getPrompt, DEFAULT_PROMPTS } from './prompts.js';

const vars = { domContent: '<div id="root">Hello</div>', pageUrl: 'https://example.com' };

(async () => {
  for (const key of Object.keys(DEFAULT_PROMPTS)) {
    try {
      const p = getPrompt(key, vars);
      console.log(`OK: ${key} -> ${p.slice(0, 120).replace(/\n/g, ' ')}...`);
    } catch (e) {
      console.error(`ERR: ${key} ->`, e && e.message);
    }
  }
})();
