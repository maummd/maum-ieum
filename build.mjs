// 마음 이음: index.html(한 파일 웹앱)과 아이콘을 web/ 폴더로 모읍니다 → 안드로이드 앱 · 웹앱이 같은 화면을 씁니다.
import { mkdirSync, copyFileSync } from "node:fs";
mkdirSync("web", { recursive: true });
for (const f of ["index.html", "icon-192.png", "icon-512.png"]) copyFileSync(f, "web/" + f);
console.log("web/ 준비 완료");
