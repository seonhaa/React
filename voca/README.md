# 토익 영단어장

Day별로 영어 단어와 뜻을 정리하고, 학습 완료 여부를 표시할 수 있는 React 단어장입니다.

## 주요 기능

- Day 목록과 Day별 단어 보기
- 단어 뜻 보기/숨기기
- 단어 학습 완료 표시
- 단어 추가와 삭제
- 새 Day 추가

## 실행 준비

Node.js와 npm을 설치한 뒤 프로젝트 폴더에서 의존성을 설치합니다.

```bash
npm install
```

`node_modules`는 설치 명령으로 다시 만들어지며, GitHub 저장소에는 포함하지 않습니다. `.gitignore`에서 이미 제외하고 있습니다.

## 데이터 API 실행

앱은 `http://localhost:3001`에서 JSON API를 사용합니다. Day와 단어 데이터는 `src/db/data.json`에 있습니다. 로컬에서 API 서버를 먼저 실행해야 목록과 저장 기능이 동작합니다.

프로젝트 폴더의 별도 터미널에서 JSON Server를 실행합니다.

```bash
npx json-server --watch src/db/data.json --port 3001
```

API 서버가 실행되면 다음 주소에서 데이터를 확인할 수 있습니다.

- `http://localhost:3001/days`
- `http://localhost:3001/words`

## React 앱 실행

API 서버를 켜 둔 상태에서 다른 터미널을 열고 다음을 실행합니다.

```bash
npm start
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 엽니다.

## 사용 가능한 명령

| 명령            | 설명             |
| --------------- | ---------------- |
| `npm start`     | 개발 서버 실행   |
| `npm run build` | 배포용 빌드 생성 |
| `npm test`      | 테스트 실행      |

## 기술 구성

- React
- JavaScript 및 JSX
- React Router DOM 5
- JSON Server를 이용한 로컬 데이터 API
