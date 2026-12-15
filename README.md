# 나의 한끼

내 몸에 맞춘 하루 칼로리와 단백질, 시간대별 식사 계획을 만들어 주는 무료 웹 앱이에요.
식사 체크, 물 마시기, 체중 기록과 그래프, 일주일 장보기 목록, 날짜별 기록 보기, 식단표 이미지 저장을 쓸 수 있어요.
자주 먹는 식품은 영양성분표 사진으로 넣을 수 있어요. 글자는 폰 안에서 읽고, 사진은 어디로도 보내지 않아요.

**열기:** https://yhsim6006-jpg.github.io/nauihankki/

- 아이폰: 사파리로 열고 공유 버튼 → 홈 화면에 추가
- 안드로이드: 크롬으로 열고 ⋮ → 홈 화면에 추가

기록은 쓰는 사람의 기기에만 저장되고 어디로도 보내지 않아요. 의료 조언이 아니에요.

- 식품 자료: 식품의약품안전처 전국통합식품영양성분정보(원재료성식품·음식·가공식품) 표준데이터, 공공데이터포털
- 사진 글자 읽기: PaddleOCR 모델(PP-OCRv6 det small, korean PP-OCRv5 rec mobile; RapidOCR ONNX 변환, Apache-2.0) + onnxruntime-web (MIT), `ocr/`
- 글꼴: Pretendard (SIL Open Font License 1.1, `fonts/LICENSE.txt`)
