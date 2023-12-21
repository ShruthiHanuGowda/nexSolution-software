import { StylesType } from '@flyksoft/design';

export const styles: StylesType = {
  mainBox: {
    display: 'flex',
    flexDirection: 'column',
    width: '100%',
    color: (theme) => theme.palette.common.white,
  },
  inputText: {
    height: '100%',
  },
  inputBox: {
    '& button:nth-child(2)': { display: 'none' },
  },
};
