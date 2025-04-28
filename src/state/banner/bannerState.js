import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();


export const bannerAtom = atom({
    key: "banner",
    default: [],
    effects_UNSTABLE: [persistAtom],
});

export const bannerByIdAtom = atom({
    key: "bannerById",
    default: [],
    effects_UNSTABLE: [persistAtom],
});

