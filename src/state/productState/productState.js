import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();

//All Products
export const productsAtom = atom({
  key: "products",
  default: [],
  effects_UNSTABLE: [persistAtom],
});

// All Brands
export const brandsAtom = atom({
  key: "brands",
  default: [],
  effects_UNSTABLE: [persistAtom],
});

// All Sizes
export const sizesAtom = atom({
  key: "sizes",
  default: [],
  effects_UNSTABLE: [persistAtom],
});

// get Product By Id
export const getProductByIdAtom = atom({
  key: "getProductById",
  default: {},
  effects_UNSTABLE: [persistAtom],
});

// get Branches
export const getBranchesAtom = atom({
  key: "getBranches",
  default: [],
  effects_UNSTABLE: [persistAtom],
});

// get Available Product By Id
export const getAvailableProductQuantityByIdAtom = atom({
  key: "getAvailableProductQuantityById",
  default: {},
  effects_UNSTABLE: [persistAtom],
});

// get Available Quantity  of Product By Id
export const getAvailableQuantityOfProductByIdAtom = atom({
  key: "getAvailableQuantityOfProductById",
  default: {},
  effects_UNSTABLE: [persistAtom],
});
