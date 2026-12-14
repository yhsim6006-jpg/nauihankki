폰 안에서 영양성분표 글자를 읽는 도구예요. 사진은 기기 밖으로 나가지 않아요.
- ort.wasm.min.js, ort-wasm-simd-threaded.mjs/.wasm: onnxruntime-web 1.31.1 (MIT, LICENSE-onnxruntime.txt)
- det.onnx: PaddleOCR PP-OCRv6_det_small, RapidOCR ONNX 변환 v3.10.0 그대로 (npm @deepailab/ocr-detector 3.10.0, Apache-2.0)
- rec_ko.onnx: PaddleOCR korean_PP-OCRv5_rec_mobile, RapidOCR ONNX 변환 v3.10.0 그대로 (npm @deepailab/ocr-recognizer-ko 3.10.0, Apache-2.0)
- ko_dict.txt: rec_ko.onnx 안에 들어 있는 글자 목록(character)을 꺼낸 것
- LICENSE-PaddleOCR-RapidOCR.txt: Apache License 2.0. PaddleOCR Copyright (c) PaddlePaddle Authors, RapidOCR Copyright RapidAI.
