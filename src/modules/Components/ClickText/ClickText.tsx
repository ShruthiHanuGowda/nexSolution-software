import { ReactNode } from 'react';
import { Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';

interface ClickTextPropsType {
  ClickIcon: ReactNode;
  onClick: () => void;
  text: string;
}

export const ClickText: React.FC<ClickTextPropsType> = (props) => {
  return (
    <Box display='flex' sx={{ mt: 1, alignItems: 'center' }} flexDirection='row'>
      {props.ClickIcon}
      <Body2
        alignItems='center'
        justifyContent='center'
        display='flex'
        sx={{
          ml: 1,
          color: (theme: any) => theme.palette.primary.main,
          cursor: 'pointer',
        }}
        onClick={() => props.onClick()}
      >
        {props.text}
      </Body2>
    </Box>
  );
};
