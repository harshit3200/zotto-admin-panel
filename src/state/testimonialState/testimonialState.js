import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();

export const testimonialState = atom({
    key: "testimonialState",
    default: [],
    effects_UNSTABLE: [persistAtom],
});

export const testimonialDetailsState = atom({
    key: "testimonialDetailsState",
    default: [],
    effects_UNSTABLE: [persistAtom],
});

export const testimonialStatusState = atom({
    key: "testimonialStatusState",
    default: [],
    effects_UNSTABLE: [persistAtom],
});