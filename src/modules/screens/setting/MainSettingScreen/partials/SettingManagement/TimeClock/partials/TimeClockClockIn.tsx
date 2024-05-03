import { FunctionComponent } from 'react';
import { useSubmitClock } from 'apis/settings/timeClockApis';
import { useAtomValue } from 'jotai';
import { timeClockCheckInDetailsAtom } from 'store/jotai/timeClock';

import { Body2, Button } from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';

interface Props {
  handleNext: (time: string) => void;
}

export const TimeClockClockIn: FunctionComponent<Props> = ({ handleNext }) => {
  const checkInDetails = useAtomValue(timeClockCheckInDetailsAtom);
  const { submitClock: clockIn } = useSubmitClock();
  const handleClockIn = async () => {
    try {
      const time = new Date().toISOString();
      await clockIn({
        employee: checkInDetails!.id,
        pin: checkInDetails!.pin,
        time,
      });
      handleNext(time);
    } catch (e) {
      console.log(e);
    }
  };

  return (
    <Grid
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        backgroundColor: (theme) => theme.palette.background.paper,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        minWidth: '550px',
        minHeight: '250px',
      }}
      p={2}
      mt={2}
    >
      <Body2 p={2} fontSize={20} fontWeight={600}>
        Hello, {checkInDetails!.name}
      </Body2>
      <Body2 mt={2} mb={8}>
        You're currently clocked out.
      </Body2>
      <Button
        sx={{
          borderRadius: (theme) => theme.spacing(1.5),
          p: 0.5,
          py: 1.2,
          mt: 0,
          mb: 3,
          fontSize: '14px !important',
        }}
        variant='contained'
        size='small'
        fullWidth
        onClick={handleClockIn}
      >
        Clock In
      </Button>
    </Grid>
  );
};
