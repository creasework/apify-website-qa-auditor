'use strict';
const { Actor } = require('apify');
const BASE = 'https://shotmint.creasework.com';

Actor.main(async () => {
  const input = (await Actor.getInput()) || {};
  const list = Array.isArray(input.urls) && input.urls.length ? input.urls : ['https://example.com'];

  let apiKey = (input.shotmintApiKey && String(input.shotmintApiKey).trim()) || process.env.SHOTMINT_API_KEY;
  if (!apiKey) {
    const kr = await fetch(`${BASE}/v1/keys/free`, { method: 'POST' });
    const kj = await kr.json();
    if (!kr.ok || !kj.key) throw new Error('Could not obtain Shotmint API key');
    apiKey = kj.key;
  }

  for (const rawUrl of list) {
    const url = String(rawUrl || '').trim();
    if (!url) continue;
    const res = await fetch(`${BASE}/v1/audit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-API-Key': apiKey },
      body: JSON.stringify({ url }),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(`QA audit failed for ${url} (HTTP ${res.status}): ${data.error || JSON.stringify(data).slice(0, 200)}`);

    const jsErrs = Array.isArray(data.console_errors) ? data.console_errors.length : (Array.isArray(data.page_errors) ? data.page_errors.length : 0);
    const broken = Array.isArray(data.broken_images) ? data.broken_images.length : 0;
    const mobOv = (data.mobile && typeof data.mobile.overflow_px === 'number') ? data.mobile.overflow_px : (typeof data.mobile_overflow_px === 'number' ? data.mobile_overflow_px : 0);
    const passed = jsErrs === 0 && broken === 0 && mobOv <= 2;

    await Actor.pushData({
      url,
      passed,
      consoleErrors: jsErrs,
      brokenImages: broken,
      mobileOverflowPx: mobOv,
      report: data,
    });
  }
});
