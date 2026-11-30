// Erzeugt ein VAPID-Schlüsselpaar. Öffentlicher Schlüssel -> wrangler.toml + index.html,
// privater Schlüssel -> nur als Worker-Secret VAPID_PRIVATE_JWK (nie ins Repository!).
const k = await crypto.subtle.generateKey({name: 'ECDSA', namedCurve: 'P-256'}, true, ['sign']);
const pub = Buffer.from(await crypto.subtle.exportKey('raw', k.publicKey)).toString('base64url');
const jwk = await crypto.subtle.exportKey('jwk', k.privateKey);
console.log(JSON.stringify({pub, jwk}));
