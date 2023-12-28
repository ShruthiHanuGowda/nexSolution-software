import { atom } from 'recoil';

export const headerTitleAtom = atom({
  key: 'headerTitle',
  default: {
    title: '',
    subTitle: '',
    describe: '',
  },
});
