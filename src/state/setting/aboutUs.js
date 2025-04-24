import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";

const { persistAtom } = recoilPersist();

export const aboutUsAtom = atom({
  key: "aboutUs",
  default: [],
  effects_UNSTABLE: [persistAtom],
});