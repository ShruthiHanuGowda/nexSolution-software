import { H6 } from '@flyksoft/design/components';

import {
  TimeLineAppointment,
  TimeLineBook,
  TimeLineCompleted,
  TimeLineEntryBox,
  TimeLineEntryForm,
} from './partials';

export const TimeLineTab = () => {
  return (
    <>
      <TimeLineEntryForm />
      <TimeLineEntryBox />
      <TimeLineCompleted />
      <TimeLineBook />
      <TimeLineAppointment />

      <H6 sx={{ pt: { lg: 6, xs: 3 } }}>
        They aren’t any entries to this timeline yet.
      </H6>
    </>
  );
};
