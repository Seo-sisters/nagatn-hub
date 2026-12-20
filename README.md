# Nagatn Hub 설치 방법 (깃허브 앱 단독 버전)

화면 전환 없이 깃허브 앱 안에서 비서가 메모 전송·브리핑·찾기를 해요.
Claude는 Cloudflare Worker(비서 서버)를 거쳐 부르고, 비용은 Claude Console 선불 크레딧에서 빠져요.

## 1. Claude API 키 만들기
1. console.anthropic.com 에 가입·로그인해요.
2. Billing에서 크레딧을 충전해요 (예: 5달러). 원하면 월 사용 한도도 정해 둬요.
3. API Keys → Create Key. 키는 한 번만 보이니 바로 2단계에 붙여 넣어요. **앱 파일이나 깃허브에는 절대 넣지 마세요.**

## 2. 비서 서버(Cloudflare Worker) 만들기
1. dash.cloudflare.com 가입 → Workers & Pages → Create → Worker → 이름 `nagatn-hub` → Deploy.
2. Edit code → 기존 내용을 지우고 `worker/worker.js` 내용을 붙여 넣고 Deploy.
3. Settings → Variables and Secrets 에 추가하고 Deploy:
   - `ANTHROPIC_API_KEY` (Secret): 1단계 키
   - `ALLOWED_EMAIL`: 본인 구글 이메일
   - `ALLOWED_ORIGIN`: `https://<깃허브아이디>.github.io` (끝에 / 없이)
   - `GOOGLE_CLIENT_ID`: 아래 3단계의 클라이언트 ID
4. Worker 주소(`https://nagatn-hub.<이름>.workers.dev`)를 복사해 둬요.

본인 구글 계정으로 로그인한 요청만 통과하니, 주소가 알려져도 다른 사람이 크레딧을 쓸 수 없어요.

## 3. 구글 로그인 연결
라잇웨잇 또는 그린노트가 쓰는 Google Cloud 프로젝트를 그대로 써요.
1. API 및 서비스 → 사용자 인증 정보 → OAuth 클라이언트(웹)를 열어요.
2. **승인된 리디렉션 URI**에 앱 주소를 그대로 추가해요 (끝의 `/`까지). 예: `https://nagatn-hub.twobok-ai.workers.dev/`
   승인된 JavaScript 원본에도 `https://nagatn-hub.twobok-ai.workers.dev` 를 넣어 두면 좋아요.
3. 클라이언트 ID를 복사해요.

## 4. config.js 고치기
```
clientId: '복사한 클라이언트 ID',
workerUrl: 'https://nagatn-hub.<이름>.workers.dev'
```

## 5. 깃허브에 올리기
1. 새 저장소(예: `nagatn-hub`)에 `index.html`, `config.js`, `manifest.json`, `sw.js`, `img` 폴더, `README.md`를 올려요. (`worker` 폴더는 올리지 않아도 돼요.)
2. Settings → Pages → Branch `main` / root 저장.
3. `https://<아이디>.github.io/nagatn-hub/` 를 폰에서 열고 홈 화면에 추가해요.

## 쓰는 법
- 사무실 물건을 눌러요: 노트북(오늘 일정·할일), 머그컵(카페인), 화분(연속 기록), 코르크보드(보내기 전 메모), 문(비서 부르기·친밀도).
- 아래 버튼: 내용 입력(토큰 0), 앱 전송·브리핑·찾기(크레딧 사용).
- 구글 연결은 1시간 유지돼요. 끝나면 오른쪽 위 [구글 연결]이 다시 나타나요.
- 가계부 시트는 읽기만, PEOPLEs는 수신함에 새 행 추가만 해요.
