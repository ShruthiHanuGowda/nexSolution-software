import { StylesType } from '@flyksoft/design';
export const styles: StylesType = {
  mainBox: {
    position: 'relative',
    display: 'inline-flex',
  },
  firstBox: {
    top: 0,
    left: 0,
    bottom: 0,
    right: 0,
    position: 'absolute',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondBox: {
    height: '89%',
    width: '90%',
    borderRadius: '50%',
    border: (theme) =>
      `${theme.spacing(0.25)} solid ${theme.palette.line.primary}`,
    zIndex: 1,
    '& p': {
      lineHeight: '320%',
      display: 'block',
      textAlign: 'center',
    },
  },
};
