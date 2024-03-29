import { Dispatch, SetStateAction } from 'react';

import { Body1, Box, ButtonBase, Subtitle1 } from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import { Select, MenuItem, Box, Body2 } from '@flyksoft/design/components';

export const AddPayAdjustmentModal = (props: {
  onRepeating: Dispatch<SetStateAction<any>>;
  onClose: () => void;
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
            position: 'relative'
          }}
        >
          <ButtonBase sx={{
            position: 'absolute',
            top: '.1rem',
            right: '1rem'
          }}
            onClick={() => props.onClose()}
          >
            <CloseSvg />
          </ButtonBase>
          <Subtitle1 sx={{ pb: 4 }}>Add pay adjustment</Subtitle1>
          <Grid lg={3.5} item ml={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={2}
            >
              Employee
            </Body2>
            <Select
              onChange={(value) => {
                setBelling(value);
              }}
              defaultValue='Saniya, Tina, and 2 others '
              fullWidth
            >
              {[
                { value: 'Every month', lable: 'Every month' },
                { value: 'Every quarterly', lable: 'Every quarterly' },
                { value: 'Every yearly', lable: 'Every yearly' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
        </Box>
      </Box>
    </>
  );
};
