import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";

const { persistAtom } = recoilPersist();

export const emergencyFeesAtom = atom({
  key: "emergencyFee",
  default: null,
  effects_UNSTABLE: [persistAtom],
});