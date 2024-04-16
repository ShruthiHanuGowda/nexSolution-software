import { useState } from 'react';

import { Box } from '@flyksoft/design';

import {
  CalenderAppointmentOneDay,
  HeaderAppointment,
  ShowTimeBlockDrawer,
  TimeBlockDrawer,
} from './partials';

export type TimeBoxType = {
  x: number;
  y: number;
  minutes: number;
} | null;

const MainAppointmentScreen = () => {
  const [timeBox, setTimeBox] = useState<TimeBoxType>(null);
  const [timeBlockBox, setTimeBlockBox] = useState<boolean>(false);

  return (
    <>
      <Box
        sx={{
          ml: 5,
          mr: 3,
          boxShadow: (theme) => theme.shadows[9],
          backgroundColor: (theme) => theme.palette.grey[100],
          borderRadius: (theme) => theme.spacing(3.5),
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          position: 'relative',
          overflow: 'auto',
          height: 'calc(100vh - 120px)',
        }}
      >
        <HeaderAppointment />
        <CalenderAppointmentOneDay timeBox={timeBox} setTimeBox={setTimeBox} />
      </Box>
      {timeBox && (
        <TimeBlockDrawer
          onCreate={() => {
            setTimeBox(null);
            setTimeBlockBox(true);
          }}
          timeBox={timeBox}
          setTimeBox={setTimeBox}
        />
      )}

      {timeBlockBox && (
        <ShowTimeBlockDrawer onClose={() => setTimeBlockBox(false)} />
      )}
    </>
  );
};

export default MainAppointmentScreen;
