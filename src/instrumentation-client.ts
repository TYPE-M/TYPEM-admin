import { guardPopState } from "@/lib/use-leave-warning";

// 등록한 순서대로 받으므로, Next.js가 시작하기 전에 등록해야 화면이 바뀌기 전에 물어볼 수 있다.
window.addEventListener("popstate", guardPopState);
