import { atom } from "recoil";
import { recoilPersist } from "recoil-persist";
const { persistAtom } = recoilPersist();

export const usersTypeState = atom({
    key: "usersTypeState",
    default: [],
    effects_UNSTABLE: [persistAtom],
});

export const readNotificationState = atom({
    key: "readNotifications",
    default: [],
    effects_UNSTABLE: [persistAtom],
});

export const unReadNotificationState = atom({
    key: "unReadNotifications",
    default: [],
    effects_UNSTABLE: [persistAtom],
});