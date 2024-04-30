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
          width: { lg: 870, xs: 300 },
          backgroundColor: '#101010CC',
          bgcolor: 'background.paper',
          borderRadius: (theme) => theme.spacing(3.5),
          boxShadow: 24,
          p: 4,
          pb: { lg: 10, xs: 4 },
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: { lg: 6, xs: 2 },
          }}
        >
          <Subtitle1
            sx={{ pb: { lg: 4, xs: 1 }, fontSize: { lg: 20, xs: 12 } }}
          >
            What would you like to edit?
          </Subtitle1>
          <ButtonBase onClick={() => props.onRepeating(false)}>
            <Box
              sx={{
                border: (theme) => `2px solid ${theme.palette.text.secondary}`,
                borderRadius: (theme) => theme.spacing(2),
                display: 'grid',
                alignContent: 'center',
                gap: { lg: 3, xs: 1 },
                p: { lg: 4, xs: 1 },
                width: { lg: 520, xs: 280 },
              }}
            >
              <Subtitle1 fontWeight={600} fontSize={{ lg: 20, xs: 12 }}>
                Repeating shifts
              </Subtitle1>
              <Body1
                fontSize={{ lg: 18, xs: 10 }}
                sx={{ color: (theme) => theme.palette.text.secondary }}
              >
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
                gap: { lg: 3, xs: 1 },
                p: { lg: 4, xs: 1 },
                width: { lg: 520, xs: 280 },
              }}
            >
              <Subtitle1
                sx={{ pb: { lg: 2, xs: 0 }, fontSize: { lg: 20, xs: 12 } }}
              >
                This day only
              </Subtitle1>
              <Body1
                fontSize={{ lg: 18, xs: 10 }}
                sx={{ color: (theme) => theme.palette.text.secondary }}
              >
                Only Nov 24, 2023
              </Body1>
            </Box>
          </ButtonBase>
        </Box>
      </Box>
    </>
  );
};
