import { Dispatch, SetStateAction } from 'react';

import { Body1, Box, ButtonBase, Subtitle1 } from '@flyksoft/design';

export const WorkHourEditModal = (props: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  onRepeating: Dispatch<SetStateAction<any>>;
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
          }}
        >
          <Subtitle1 sx={{ pb: 4 }}>What would you like to edit?</Subtitle1>
          <ButtonBase onClick={() => props.onRepeating(false)}>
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
              <Subtitle1>Repeating shifts</Subtitle1>
              <Body1 sx={{ color: (theme) => theme.palette.text.secondary }}>
                All Fridays beginning with Nov 24,2023
              </Body1>
            </Box>
          </ButtonBase>
          <ButtonBase onClick={() => props.onRepeating(true)}>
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
              <Subtitle1>This day only</Subtitle1>
              <Body1 sx={{ color: (theme) => theme.palette.text.secondary }}>
                Only Nov 24, 2023
              </Body1>
            </Box>
          </ButtonBase>
        </Box>
      </Box>
    </>
  );
};
