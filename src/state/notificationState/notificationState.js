import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();

export const usersTypeState = atom({
    key: "usersTypeState",
    default: [],
    effects_UNSTABLE: [persistAtom],
});