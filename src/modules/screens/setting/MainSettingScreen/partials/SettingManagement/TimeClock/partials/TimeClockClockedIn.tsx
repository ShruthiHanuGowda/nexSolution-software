import { FunctionComponent } from 'react';
import { useAtomValue } from 'jotai';
import moment from 'moment';
import { timeClockCheckInDetailsAtom } from 'store/jotai/timeClock';

import { Body2, Button } from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';

interface Props {
  time: string;
  handleNext: () => void;
}

export const TimeClockClockedIn: FunctionComponent<Props> = ({
  time,
  handleNext,
}) => {
  const checkInDetails = useAtomValue(timeClockCheckInDetailsAtom);
  const handleClockIn = async () => {
    handleNext();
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
        Thank you, {checkInDetails!.name}
      </Body2>
      <Body2 mt={2} mb={8}>
        {`You're clocked in since ${moment(new Date(time)).format('hh:mm A')}.`}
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
        Okay
      </Button>
    </Grid>
  );
};
