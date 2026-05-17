/** 演示用静态数据，后续对接后端时替换 */

export const babyProfile = {
  name: "小年糕",
  birthDate: "2025-06-18",
  avatarColor: "from-macaron-mint to-macaron-lavender",
};

export const milestoneSamples = [
  { id: 1, title: "第一次翻身", date: "2025-09-02", hasPhoto: true },
  { id: 2, title: "叫妈妈", date: "2026-01-20", hasPhoto: false },
  { id: 3, title: "第一次吃辅食", date: "2025-12-01", hasPhoto: true },
];

export const albumByMonth = [
  { month: "2026年3月", count: 42, cover: "mint" as const },
  { month: "2026年2月", count: 38, cover: "pink" as const },
  { month: "2026年1月", count: 51, cover: "lavender" as const },
];

export const locations = [
  { name: "家中", count: 128 },
  { name: "公园 · 朝阳", count: 24 },
  { name: "儿保 · 市儿童医院", count: 8 },
];

export const vaccines = [
  { name: "卡介苗", dose: 1, due: "2025-06-18", done: "2025-06-20", status: "done" as const },
  { name: "乙肝疫苗", dose: 1, due: "2025-06-18", done: "2025-06-18", status: "done" as const },
  { name: "乙肝疫苗", dose: 2, due: "2025-07-18", done: "2025-07-22", status: "done" as const },
  { name: "脊灰疫苗（IPV）", dose: 1, due: "2026-04-05", done: null, status: "upcoming" as const },
  { name: "百白破", dose: 1, due: "2026-04-12", done: null, status: "soon" as const },
];
