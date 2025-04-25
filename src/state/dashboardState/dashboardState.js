import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();

export const branchCountAtom = atom({
  key: "branchCount",
  default: null,
  effects_UNSTABLE: [persistAtom],
});

export const deliveryboyCountAtom = atom({
  key: "deliveryboyCount",
  default: null,
  effects_UNSTABLE: [persistAtom],
});

export const customerCountAtom = atom({
  key: "customerCount",
  default: null,
  effects_UNSTABLE: [persistAtom],
});

export const orderCountAtom = atom({
  key: "orderCount",
  default: null,
  effects_UNSTABLE: [persistAtom],
});

export const branchOverviewAtom = atom({
  key: "branchOverview",
  default: null,
  effects_UNSTABLE: [persistAtom],
});

export const deliveryReportsAtom = atom({
  key: "deliveryReports",
  default: null,
  effects_UNSTABLE: [persistAtom],
});

export const incomeReportsAtom = atom({
  key: "incomeReports",
  default: null,
  effects_UNSTABLE: [persistAtom],
});

export const branchesAtom = atom({
  key: "branches",
  default: null,
  effects_UNSTABLE: [persistAtom],
});

export const yearListAtom = atom({
  key: "yearList",
  default: null,
  effects_UNSTABLE: [persistAtom],
});