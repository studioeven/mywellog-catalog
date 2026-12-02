import { test } from "node:test";
import assert from "node:assert/strict";
import { classifyAreas } from "./areas.ts";

// 2026-12-02 전체 데이터(42,125개) 점검에서 나온 사례
test("칼륨 '전해질 균형' 문구는 비타민·무기질", () => {
  assert.ok(classifyAreas("체내 물과 전해질 균형에 필요").includes("nutrient"));
});
test("줄바꿈 없는 공백(NBSP)이 섞인 문구도 매칭", () => {
  assert.ok(classifyAreas("유해산소로부터 세포를 보호하는데 필요").includes("nutrient"));
});
test("'세포 분열'처럼 띄어 쓴 표기도 비타민·무기질", () => {
  assert.ok(classifyAreas("정상적인 세포 분열에 필요").includes("nutrient"));
});
test("멀티비타민은 골다공증 문구가 있어도 뼈·관절 아님", () => {
  const t = "어두운 곳에서 시각 적응을 위해 필요, 뼈의 형성과 유지에 필요, 골다공증발생 위험 감소에 도움을 줌, 뼈와 치아 형성에 필요";
  assert.ok(!classifyAreas(t).includes("bone"));
});
test("골다공증 문구가 있는 칼슘 제품은 뼈·관절", () => {
  assert.ok(classifyAreas("뼈와 치아 형성에 필요, 골다공증발생 위험 감소에 도움을 줌").includes("bone"));
});
test("일반어 '필요'만으로는 비타민·무기질 아님", () => {
  assert.ok(!classifyAreas("간 건강에 필요함").includes("nutrient"));
});
test("B군만 더한 칼슘·마그네슘 제품(골다공증 문구)은 뼈·관절", () => {
  const t = "에너지 생성에 필요, 신경과 근육 기능 유지에 필요, 뼈와 치아 형성에 필요, 골다공증발생 위험 감소에 도움을 줌";
  assert.ok(classifyAreas(t).includes("bone"));
});
test("이름이 멀티비타민이면 골다공증 경로로는 뼈·관절 아님", () => {
  const t = "에너지 생성에 필요, 신경과 근육 기능 유지에 필요, 뼈와 치아 형성에 필요, 골다공증발생 위험 감소에 도움을 줌";
  assert.ok(!classifyAreas(t, "올인원멀티비타민").includes("bone"));
  assert.ok(classifyAreas(t, "마그네슘 B6").includes("bone"));
});
test("이름이 멀티여도 관절 기능성을 직접 말하면 뼈·관절", () => {
  assert.ok(classifyAreas("관절 및 연골 건강에 도움을 줄 수 있음", "멀티 관절케어").includes("bone"));
});
test("이름이 '올인원·멀티 칼슘'이면 칼슘 제품으로 보고 뼈·관절 유지, 멀티비타민은 제외", () => {
  const t = "뼈와 치아 형성에 필요, 골다공증발생 위험 감소에 도움을 줌";
  for (const n of ["비오팜 올인원 칼슘", "이든 멀티 칼슘&마그네슘", "닥터프로그램 칼마디 올인원 플러스", "EGUOO 올인원 뼈 서포트"]) assert.ok(classifyAreas(t, n).includes("bone"), n);
  for (const n of ["데일리 쑥쑥 칼슘 멀티비타민 젤리", "하나미 올인원 바이탈부스터", "어린이 종합비타민"]) assert.ok(!classifyAreas(t, n).includes("bone"), n);
});
test("영양소 필수 기능 문구만으로는 면역·피부·치아·항산화 아님", () => {
  const t = "정상적인 면역기능에 필요, 피부와 점막을 형성하고 기능을 유지하는데 필요, 뼈와 치아 형성에 필요, 유해산소로부터 세포를 보호하는데 필요";
  const a = classifyAreas(t);
  for (const id of ["immune", "skin", "dental", "antioxidant"]) assert.ok(!a.includes(id), id);
  assert.ok(a.includes("nutrient"));
});
test("개별 기능성 문구는 그대로 면역·피부·치아·항산화", () => {
  assert.ok(classifyAreas("면역기능 증진에 도움을 줄 수 있음").includes("immune"));
  assert.ok(classifyAreas("피부 보습에 도움을 줄 수 있음").includes("skin"));
  assert.ok(classifyAreas("충치 발생 위험 감소에 도움을 줌").includes("dental"));
  assert.ok(classifyAreas("항산화에 도움을 줄 수 있음").includes("antioxidant"));
});
test("'항산화 작용을 하여 …' 영양소 문구와 원문 오타 변형도 영양소 문구로 본다", () => {
  const t = "항산화 작용을 하여 유해산소로부터 세포를 보호하는데 필요, 뼈와치아형성에필요, 피부와 점막을 형선하고 기능을 유지하는데 필요, 정상적인 면역기능 필요";
  const a = classifyAreas(t);
  for (const id of ["immune", "skin", "dental", "antioxidant"]) assert.ok(!a.includes(id), id);
});
