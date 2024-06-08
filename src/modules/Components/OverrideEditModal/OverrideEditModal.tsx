import { Dispatch, SetStateAction } from 'react';

import { Body1, Box, ButtonBase, Subtitle1 } from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';

export const OverrideEditModal = (props: {
  onRevert: Dispatch<SetStateAction<any>>;
  onDayOverride: () => void;
  onClose: () => void;
  title: string;
  subtitle: string;
}) => {
  return (
    <>
      <Box
        sx={{
          position: 'absolute' as const,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 870,
          backgroundColor: '#101010CC',
          bgcolor: 'background.paper',
          borderRadius: (theme) => theme.spacing(3.5),
          boxShadow: 24,
          p: 4,
          pb: 10,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 6,
            position: 'relative',
          }}
        >
          <ButtonBase
            sx={{
              position: 'absolute',
              top: '.1rem',
              right: '1rem',
            }}
            onClick={() => props.onClose()}
          >
            <CloseSvg />
          </ButtonBase>
          <Subtitle1 sx={{ pb: 4 }}>What would you like to edit?</Subtitle1>
          <ButtonBase onClick={() => props.onDayOverride()}>
            <Box
              sx={{
                border: (theme) => `2px solid ${theme.palette.text.secondary}`,
                borderRadius: (theme) => theme.spacing(2),
                display: 'grid',
                alignContent: 'center',
                gap: 3,
                p: 4,
                width: 520,
              }}
            >
              <Subtitle1>Day override</Subtitle1>
              <Body1 sx={{ color: (theme) => theme.palette.text.secondary }}>
                {props.title}
              </Body1>
            </Box>
          </ButtonBase>
          <ButtonBase onClick={() => props.onRevert(true)}>
            <Box
              sx={{
                border: (theme) => `2px solid ${theme.palette.text.secondary}`,
                borderRadius: (theme) => theme.spacing(2),
                display: 'grid',
                alignContent: 'center',
                gap: 3,
                p: 4,
                width: 520,
              }}
            >
              <Subtitle1>Revert to regular schedule</Subtitle1>
              <Body1 sx={{ color: (theme) => theme.palette.text.secondary }}>
                {props.subtitle}
              </Body1>
            </Box>
          </ButtonBase>
        </Box>
      </Box>
    </>
  );
};
