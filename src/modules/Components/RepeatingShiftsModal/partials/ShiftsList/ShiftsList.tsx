import React from 'react';

import { Body1, Box, ButtonBase } from '@flyksoft/design';
import { OutlineAddSvg, OutlineWarningSvg } from '@flyksoft/icons/svg';
import { Shift } from '@flyksoft/modules/Components/Shift/Shift';
import { ShiftItem } from '../../RepeatingShiftsModal';

interface ShiftsListPropsType {
  shifts: ShiftItem[];
  addShift: () => void;  
  deleteShift: (id:any) => void;  
  thisDayOnly: boolean;
  handleStartTime: (value:string,id:string) => void;
  handleEndTime: (value:string, id:string) => void;
  commandTitle: string;
  showShiftAlaram: boolean;
}
export const ShiftsList: React.FC<ShiftsListPropsType> = ({
  shifts,
  addShift,
  deleteShift,
  thisDayOnly,
  handleStartTime,
  handleEndTime,
  commandTitle,
  showShiftAlaram,
}) => {
  return (
    <Box sx={{ width: '100%' }}>
      {shifts?.map((item) => (
        <Shift
          handleStartTimeChange={(value: string) =>
            handleStartTime(value, item.id)
          }
          handleEndTimeChange={(value: string) => handleEndTime(value, item.id)}
          handleDelete={deleteShift}
          id={item.id}
          startAt={item?.startAt}
          endAt={item?.endAt}
        />
      ))}
      {!shifts?.length && (
        <Body1
          mb={3}
          fontWeight={600}
          fontSize={16}
          sx={{ textAlign: 'center' }}
        >
          There are no shifts on this day
        </Body1>
      )}
      <ButtonBase sx={{ width: '100%' }}>
        <OutlineAddSvg />
        <Body1
          onClick={() => addShift()}
          sx={{ color: (theme) => theme.palette.primary.main }}
        >
          {commandTitle}
        </Body1>
      </ButtonBase>
      {!thisDayOnly && showShiftAlaram && (
        <Box
          sx={{
            display: 'flex',
            gap: 1,
            pt: 3,
            justifyContent: 'center',
          }}
        >
          <>
            <OutlineWarningSvg />
            <Body1 sx={{ color: (theme) => theme.palette.error.main }}>
              Overlapping shifts are not allowed.
            </Body1>
          </>
        </Box>
      )}
    </Box>
  );
};
