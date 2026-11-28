// 마음 이음: index.html(한 파일 웹앱)과 아이콘, 공용 도구(lib/)를 web/ 폴더로 모읍니다 → 안드로이드 앱 · 웹앱이 같은 화면을 씁니다.
import { mkdirSync, copyFileSync, readdirSync } from "node:fs";
mkdirSync("web/lib", { recursive: true });
for (const f of ["index.html", "icon-192.png", "icon-512.png"]) copyFileSync(f, "web/" + f);
// 알림 · 스캔 · 파일 읽기 도구 (사진 글자 인식은 필요할 때 maummd.github.io/lib/ocr 에서 받아요)
for (const f of readdirSync("lib")) copyFileSync("lib/" + f, "web/lib/" + f);
console.log("web/ 준비 완료");
