import { useState } from 'react';
import {
  Body1,
  Box,
  Button,
  ButtonBase,
  MenuItem,
  Select,
  Subtitle1,
} from '@flyksoft/design';
import { OutlineAddSvg, OutlineWarningSvg } from '@flyksoft/icons/svg';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
import { Shift } from './partials/shift/shift';

type ShiftItem = {
  id: number;
};

export const RepeatingShiftsModal = () => {
  const [shifts, setShifts] = useState<Array<ShiftItem>>([{ id: 1 }]);
  const addShift = () => {
    setShifts((prevState) => [
      ...prevState,
      { id: prevState[prevState?.length - 1]?.id + 1 || 1 },
    ]);
  };
  const deleteShift = (id) => {
    setShifts((prevState) => prevState.filter((item) => item.id !== id));
  };
  return (
    <>
      <Box
        sx={{
          position: 'absolute' as const,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 700,
          backgroundColor: '#101010CC',
          bgcolor: 'background.paper',
          borderRadius: (theme) => theme.spacing(3.5),
          boxShadow: 24,
          p: 4,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 9,
            px: 12,
            pb: 8,
          }}
        >
          <Box
            sx={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            <Subtitle1 sx={{ pb: 4 }}>Edit shifts for Fridays</Subtitle1>
            <Body1>
              Changes apply to all Fridays starting on Nov 24, 2023. This will
              not affect days with manual schedule overrides.
            </Body1>
          </Box>

          <Box sx={{ width: '100%' }}>
            {shifts.map((item) => (
              <Shift handleDelete={deleteShift} id={item.id} />
            ))}
            <ButtonBase sx={{ width: '100%' }}>
              <OutlineAddSvg />
              <Body1
                onClick={() => addShift()}
                sx={{ color: (theme) => theme.palette.primary.main }}
              >
                Add a shift
              </Body1>
            </ButtonBase>
            <Box
              sx={{ display: 'flex', gap: 1, pt: 3, justifyContent: 'center' }}
            >
              <OutlineWarningSvg />
              <Body1 sx={{ color: (theme) => theme.palette.error.main }}>
                Overlapping shifts are not allowed.
              </Body1>
            </Box>
          </Box>

          <Box
            sx={{
              display: 'flex',
              gap: 2,
              pt: 2.5,
            }}
          >
            <Button sx={{ px: 5 }} variant='outlined'>
              Cancel
            </Button>
            <Button
              sx={{ borderRadius: '10px !important', px: 6 }}
              variant='contained'
            >
              Save
            </Button>
          </Box>
        </Box>
      </Box>
    </>
  );
};
