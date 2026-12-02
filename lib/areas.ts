// 기능성 분야. 분야 이름은 서비스가 붙인 묶음이고, 판단 근거는 언제나 제품의 '주된 기능성' 원문이다.
// shortcut: 원문 키워드 매칭이라 표현이 다르면 놓친다. 전체 데이터가 들어오면 미분류 비율을 보고 키워드를 보강한다.

export interface Area { id: string; label: string; short: string; match: RegExp } // short: 바로가기 칸에 한 줄로 들어가는 이름(5자 이내)

// 멀티비타민에만 함께 나오는 영양소 문구(비타민 A·C·B군). 아연(세포분열)은 칼슘·마그네슘 제품에도 들어 있어 넣지 않는다. 칼슘·마그네슘·비타민 D 제품에는 없다.
const MULTI_MARK = "시각 적응|결합조직"; // 비타민 A·C 문구. B군만 더한 칼슘·마그네슘 제품은 멀티비타민으로 보지 않는다(2026-12-02 전체 점검)
const CAMG_MARK = "뼈와 치아 형성|신경과 근육 기능"; // 칼슘·마그네슘 고시 문구

export const AREAS: Area[] = [
  { id: "eye", label: "눈 건강", short: "눈 건강", match: /눈|황반/ },
  { id: "gut", label: "장 건강", short: "장 건강", match: /배변|장 건강|장건강|유익균|유해균|장내/ },
  { id: "immune", label: "면역 기능", short: "면역", match: /면역/ },
  { id: "blood", label: "혈행·혈중 지질", short: "혈행", match: /혈행|혈액흐름|중성지방|중성지질|콜레스테롤/ },
  { id: "liver", label: "간·피로", short: "간·피로", match: /간 건강|간건강|간기능|(?<!눈의 )피로(?!도)/ },
  // 영양소 기능 문구(뼈의 형성과 유지에 필요, 신경과 근육 기능 유지에 필요)만으로는 뼈·관절로 보지 않는다(2026-12-02 리뷰).
  // '골다공증' 문구는 칼슘·마그네슘 제품(CAMG_MARK)이면 넣되, 멀티비타민 표지(MULTI_MARK)가 함께 있으면 넣지 않는다(2026-12-02 명진).
  // 비타민 D만 곁들인 제품(오메가3+비타민 D 등)도 넣지 않는다.
  { id: "bone", label: "뼈·관절·근육", short: "뼈·관절", match: new RegExp(`뼈 ?건강|골밀도|관절|연골|근력|근육 ?(량|건강|기능 개선)|^(?![\\s\\S]*(${MULTI_MARK}))(?=[\\s\\S]*(${CAMG_MARK}))[\\s\\S]*골다공증`) },
  { id: "antioxidant", label: "항산화", short: "항산화", match: /항산화|유해산소/ },
  { id: "skin", label: "피부 건강", short: "피부", match: /피부/ },
  { id: "bodyfat", label: "체지방 감소", short: "체지방", match: /체지방/ },
  { id: "memory", label: "기억력·인지", short: "기억력", match: /기억력|인지/ },
  { id: "sleep", label: "수면·긴장 완화", short: "수면", match: /수면|긴장/ },
  { id: "glucose", label: "혈당", short: "혈당", match: /혈당/ },
  // 2026-11-25 명진: 기능성 태그를 늘림. 식약처 고시 기능성 문구에서 자주 쓰는 표현만 키워드로 둔다
  { id: "menopause", label: "여성 갱년기", short: "갱년기", match: /갱년기/ },
  { id: "pms", label: "월경 전 불편", short: "월경", match: /월경/ },
  { id: "vaginal", label: "질 건강", short: "질 건강", match: /질 건강|질건강|질내/ },
  { id: "prostate", label: "전립선", short: "전립선", match: /전립선/ },
  { id: "urinary", label: "요로·배뇨", short: "배뇨", match: /요로|배뇨|방광/ },
  { id: "stomach", label: "위 건강·소화", short: "위·소화", match: /위 건강|위건강|위 점막|위점막|위 불편|헬리코박터|소화/ },
  { id: "pressure", label: "혈압", short: "혈압", match: /혈압/ },
  { id: "dental", label: "치아·잇몸", short: "치아", match: /치아|잇몸|충치/ },
  { id: "hair", label: "모발", short: "모발", match: /모발/ },
  { id: "stress", label: "스트레스", short: "스트레스", match: /스트레스/ },
  { id: "endurance", label: "운동 수행·지구력", short: "운동력", match: /운동수행|운동 수행|지구력/ },
  { id: "nose", label: "코·과민 반응", short: "코", match: /코 상태|코상태|과민 ?반응/ },
  { id: "growth", label: "어린이 성장", short: "성장", match: /키 성장|어린이 성장|성장기/ },
  // 영양소 기능성 고시 문구에만 쓰이는 표현으로 잡는다. '필요·형성·정상적인' 같은 일반어는 다른 원료 문구에도 걸려 뺐다(2026-12-02 리뷰).
  { id: "nutrient", label: "비타민·무기질", short: "비타민", match: /에너지 ?(생성|이용|대사)|세포 ?분열|시각 적응|결합조직|호모시스테인|칼슘과 인이|뼈와 치아 형성|뼈 형성에 필요|뼈의 형성과 유지에 필요|신경과 근육 기능|혈액 ?응고|철의 (흡수|운반)|엽산 대사|효소의 활성|갑상선 호르몬|혈액 ?생성|신경관|세포를 보호하는 ?데 필요|전해질 균형|대사에 관여/ },
];

// 예전 카탈로그의 분야 id를 합친 분야로 옮긴다(피로→간·피로)
const MERGED: Record<string, string> = { fatigue: "liver" };
export const mergedArea = (id: string) => MERGED[id] ?? id;
export const mergeAreas = (ids: string[]) => [...new Set(ids.map(mergedArea))];

export const areaLabel = (id: string) => AREAS.find((a) => a.id === mergedArea(id))?.label ?? id;

// 영양소 필수 기능 문구. 예: 아연·비타민 C·D·셀렌 '정상적인 면역기능에 필요', 비타민 A·나이아신 '피부와 점막을 형성하고 기능을 유지하는데 필요',
// 칼슘 '뼈와 치아 형성에 필요', 비타민 E·C·셀렌 '유해산소로부터 세포를 보호하는데 필요'
const NUTRIENT_CLAIM = /(항산화 ?작용을 ?하여,? ?)?유해산소로부터 ?세포를 ?보호하는 ?데 ?필요|정상(적|정)?인? 면역 ?기능(에|과 세포 ?분열에|•세포 ?분열에)? ?필요|피부[와과의]? ?[잠점]막을? ?[형혈]?[성선]? ?하고 기능을 유지하.{0,3}데 ?필요|뼈[와의]? ?치아 ?[형혈]성에 ?필요/g; // 원문 오타·붙여쓰기 변형 포함(2026-12-02 전체 점검)
const STRIPPED = new Set(["immune", "skin", "dental", "antioxidant"]);

// 뼈·관절을 직접 말하는 문구. 이것 없이 '골다공증' 경로로만 들어온 제품은 이름이 멀티비타민이면 뺀다.
const BONE_DIRECT = /뼈 ?건강|골밀도|관절|연골|근력|근육 ?(량|건강|기능 개선)/;
// 비타민 A·C 없이 B군·미네랄만 넣은 멀티비타민이 MULTI_MARK를 피해 들어오는 것을 막는다(2026-12-02 전체 점검, 19개).
// 단, '올인원 칼슘'처럼 이름에 칼슘·마그네슘·뼈가 함께 있으면 칼슘·마그네슘 제품으로 본다. '멀티비타민·종합비타민'은 그래도 뺀다.
const MULTI_NAME = /멀티|종합|올인원|multi/i;
const MULTIVITAMIN_NAME = /멀티 ?비타민|종합 ?비타민|multi ?vitamin/i;
const CAMG_NAME = /칼슘|마그네슘|칼마|뼈/;
const isMultiName = (name: string) => MULTIVITAMIN_NAME.test(name) || (MULTI_NAME.test(name) && !CAMG_NAME.test(name));

export function classifyAreas(functionality: string | null, name?: string | null): string[] {
  if (!functionality) return [];
  // 원문에 줄바꿈 없는 공백(NBSP) 등이 섞여 있어 공백 문자를 모두 일반 공백 하나로 맞춘 뒤 매칭한다(2026-12-02 전체 데이터 점검).
  const text = functionality.replace(/\s+/g, " ");
  // 비타민·무기질 고시 문구(영양소 필수 기능)는 면역·피부·치아·항산화 분야의 근거로 쓰지 않는다. 뼈·관절과 같은 원칙(2026-12-02).
  const plain = text.replace(NUTRIENT_CLAIM, " ");
  const ids = AREAS.filter((a) => a.match.test(STRIPPED.has(a.id) ? plain : text)).map((a) => a.id);
  if (name && isMultiName(name) && !BONE_DIRECT.test(text)) return ids.filter((id) => id !== "bone");
  return ids;
}
