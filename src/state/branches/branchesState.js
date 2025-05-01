import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();

export const Allbranches = atom({
  key: "allbranches",
  default: [],
  effects_UNSTABLE: [persistAtom]
});

export const branchByIdAtom = atom({
  key: "branchByIdAtom",
  default: {
    branch: {},
    availableDeliveryBoys: [],
    availableProductDetails: []
  }
});
