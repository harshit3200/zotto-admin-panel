import {atom} from 'recoil';
import {recoilPersist} from 'recoil-persist';
const {persistAtom} = recoilPersist();

export const orderAtom = atom({
  key: 'orderAtom', 
  default: [],
  effects_UNSTABLE: [persistAtom],
});

export const orderDetailsAtom = atom({
    key: "orderDetailsAtom",
    default: null,
    effects_UNSTABLE: [persistAtom],
})