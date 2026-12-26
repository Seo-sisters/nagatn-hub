// Nagatn Hub 설정
window.HUB_CONFIG = {
  // 구글 클라우드 OAuth 클라이언트 ID (라잇웨잇·그린노트와 같은 프로젝트의 것)
  clientId: '85395001678-cf349inm0rdeplj501bp6c26hqnhmgm3.apps.googleusercontent.com',
  // Cloudflare Worker 주소 (Claude 호출)
  workerUrl: 'https://nagatn-hub-api.twobok-ai.workers.dev',
  // Claude 화면 주소 (전송·분석·검색 각각 하나)
  artifacts: {
    send: 'https://claude.ai/artifact/MAYxKXY4T84W7p99m8SWAY',
    analyze: 'https://claude.ai/artifact/D7HfMdQcrxupWPCtWk7XjP',
    search: 'https://claude.ai/artifact/Vbekjub9btV6M2DPsG7h3x'
  }
};
