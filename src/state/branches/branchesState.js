import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();

export const allBranches = atom({
  key: "allBranches",
  default: [],
  effects_UNSTABLE: [persistAtom]
});

export const branchByIdAtom = atom({
  key: "branchByIdAtom",
  default: {
    branch: {},

    availableProductDetails: []
  }
});

export const deliveryboyListAtom = atom({
  key: "deliveryboyList",
  default: {
    deliveryBoys: []
  }
});

export const ProductDetailsAtom = atom({
  key: "ProductDetailsAtom",
  default: {
    ProductDetails: []
  }
});

export const productByIdAtom = atom({
  key: "productByIdAtom",
  default: {
    product: []
  }
});
