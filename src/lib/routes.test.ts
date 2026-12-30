import { expect, it } from "vitest";
import { ROUTES } from "./routes";

it("전공 id에 주소에서 뜻이 있는 글자가 있어도 다른 화면으로 가지 않는다", () => {
  expect(ROUTES.major("a/b?c")).toBe("/majors/a%2Fb%3Fc");
  expect(ROUTES.roadmap("a/b?c")).toBe("/roadmaps/a%2Fb%3Fc");
});

it("로그인하지 못한 이유를 로그인 화면에 알린다", () => {
  expect(ROUTES.loginFailed("cancelled")).toBe("/login?failed=cancelled");
});
