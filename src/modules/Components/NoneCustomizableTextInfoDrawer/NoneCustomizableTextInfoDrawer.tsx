import { FunctionComponent } from 'react';
import {
  Body2,
  Box,
  ButtonBase,
  Drawer,
  Subtitle2,
} from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import { Message } from '../Message/Message';

interface ITextInfoDrawerProps {
  open: boolean;
  onClose: () => void;
  title: string;
  message: string;
  configElements?: React.ReactNode;
}

export const NoneCustomizableTextInfoDrawer: FunctionComponent<ITextInfoDrawerProps> = (
  props
) => {
  const list = () => (
    <Box
      sx={{
        pl: { lg: 3, xs: 2 },
        pt: { lg: 5, xs: 2 },
        pr: { lg: 3, xs: 2 },
        overflow: 'scroll',
      }}
      role='presentation'
    >
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          gap: 3,
          pb: { lg: 5, xs: 4 },
        }}
      >
        <Box sx={{ display: 'flex' }}>
          <ButtonBase onClick={props.onClose}>
            <CloseSvg />
          </ButtonBase>
          <Subtitle2>{props.title}</Subtitle2>
        </Box>
      </Box>
      <Box sx={{width : '100%'}}>
        {props.configElements}
      </Box>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
        mt={4}
      >

        <Body2 sx={{ color: '#808080' }} fontSize={16} fontWeight={500}>
          This message cannot be customized.
        </Body2>
        <Body2 fontSize={16} fontWeight={600} sx={{
          color: '#5546A0',
          borderBottom: '1px solid #5546A0'
        }}>
          Send a test
        </Body2>
      </Box>
      <Box mt={3} sx={{
        border: '1px solid #C0C0C0',
        borderRadius: '15px',
        textAlign: 'end',
        minHeight: '300px'
      }} p={10} pt={3} pl={5}>
        <Message text={props.message} />
      </Box>
    </Box>
  );
  return (
    <>
      <div>
        <Drawer
          sx={{
            '.MuiPaper-root': {
              width: { lg: '660px', xs: '100%' },
              overflow: 'scroll',
            },
          }}
          anchor='right'
          open={props.open}
          onClose={props.onClose}
        >
          {list()}
        </Drawer>
      </div>
    </>
  );
};
