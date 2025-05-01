import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";

const { persistAtom } = recoilPersist();

export const deliveryboyListAtom = atom({
  key: "deliveryList",
  default: [],
  effects_UNSTABLE: [persistAtom],
});

export const deliveryboyDetailsAtom = atom({
  key: "deliveryboyDetails",
  default: null,
  effects_UNSTABLE: [persistAtom],
});
