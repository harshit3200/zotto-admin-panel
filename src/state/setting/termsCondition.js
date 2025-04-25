import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";

const { persistAtom } = recoilPersist();

export const userTermsAtom = atom({
  key: "userTerms",
  default: null,
  effects_UNSTABLE: [persistAtom],
});