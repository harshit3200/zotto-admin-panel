import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";

const { persistAtom } = recoilPersist();

export const userPolicyAtom = atom({
  key: "userPolicy",
  default: null,
  effects_UNSTABLE: [persistAtom],
});