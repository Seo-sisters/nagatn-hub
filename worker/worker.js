// Nagatn Hub 비서 서버 (Cloudflare Worker)
// - Claude API 키는 이 서버의 비밀 변수에만 두고, 앱에는 절대 넣지 않아요.
// - 본인 구글 계정으로 로그인한 요청만 통과시켜요.
//
// Worker 설정(Settings → Variables)에 넣을 것
//   ANTHROPIC_API_KEY  (Secret)  Claude Console에서 만든 API 키
//   ALLOWED_EMAIL      (Text)    본인 구글 이메일
//   ALLOWED_ORIGIN     (Text)    https://<깃허브아이디>.github.io
//   GOOGLE_CLIENT_ID   (Text)    config.js 의 clientId 와 같은 값
//   MODEL              (Text, 선택) 기본 claude-sonnet-5-5

export default {
  async fetch(req, env) {
    const origin = req.headers.get('Origin') || '';
    const cors = {
      'Access-Control-Allow-Origin': env.ALLOWED_ORIGIN,
      'Access-Control-Allow-Headers': 'Authorization, Content-Type',
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Vary': 'Origin'
    };
    if (req.method === 'OPTIONS') return new Response(null, { headers: cors });
    if (req.method !== 'POST' || origin !== env.ALLOWED_ORIGIN) return new Response('forbidden', { status: 403, headers: cors });

    // 구글 로그인 확인: 토큰이 이 앱의 것이고, 본인 이메일인지
    const tok = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
    if (!tok) return new Response('no token', { status: 401, headers: cors });
    const info = await fetch('https://www.googleapis.com/oauth2/v3/tokeninfo?access_token=' + encodeURIComponent(tok));
    if (!info.ok) return new Response('bad token', { status: 401, headers: cors });
    const ti = await info.json();
    const okEmail = String(ti.email || '').toLowerCase() === String(env.ALLOWED_EMAIL || '').toLowerCase() && String(ti.email_verified) === 'true';
    const okApp = !env.GOOGLE_CLIENT_ID || ti.aud === env.GOOGLE_CLIENT_ID || ti.azp === env.GOOGLE_CLIENT_ID;
    if (!okEmail || !okApp) return new Response('not allowed', { status: 403, headers: cors });

    let body;
    try { body = await req.json(); } catch (e) { return new Response('bad json', { status: 400, headers: cors }); }
    const payload = {
      model: env.MODEL || 'claude-sonnet-5-5',
      max_tokens: Math.min(Number(body.max_tokens) || 4000, 8000),
      system: body.system,
      messages: body.messages,
      tools: body.tools
    };
    const r = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: { 'x-api-key': env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return new Response(await r.text(), { status: r.status, headers: { ...cors, 'Content-Type': 'application/json' } });
  }
};
