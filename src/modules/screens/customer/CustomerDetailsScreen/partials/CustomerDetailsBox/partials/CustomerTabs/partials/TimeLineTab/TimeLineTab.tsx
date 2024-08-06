import { GetCustomerTimeLinesResponse, useGetTimeLines } from 'apis/Customer/customerApi';
import { atom, useAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useParams } from 'react-router-dom';

import { Body1, Body2, Button } from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';

import { Box } from '@mui/system';
import {
  TimeLineAppointment,
  TimeLineCompleted,
  TimeLineEntryBox,
  TimeLineEntryForm,
} from './partials';

export const timeLineFilterAtom = atom<"all" | "appointment" | "note" | "invoice">('all');


export const TimeLineTab = () => {
  const { t } = useTranslation();
  const [timeLineFilter, setTimeLineFilter] = useAtom(timeLineFilterAtom);
  const [tabChanged, setTabChanged] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const { id } = useParams();
  const [page, setPage] = useState(1);
  const [timeLines, setTimeLines] = useState<GetCustomerTimeLinesResponse['results']>([]);
  const { data, isLoading } = useGetTimeLines(id!, page, timeLineFilter);
  useEffect(() => {
    if (data) {
      setTimeLines((oldTimeLines) => [...oldTimeLines, ...data.results]);
    }

    setTimeout(() => {
      setLoading(false);
    }, 500);

  }, [data]);

  useEffect(() => {
    setLoading(true);
    setTimeLines([]);
    setPage(1);
  }, [timeLineFilter]);

  return (
    <>
      <TimeLineEntryForm />
      <Box sx={{
        position: 'sticky',
        top: "30px",
        background: '#f7f7f9',
        pb: 1,
      }} >

        <Grid item mt={5}>
          <Body2 fontSize={16} fontWeight={500} sx={{ textAlign: 'center' }}>
            {t('Filter by')}:
          </Body2>
        </Grid>
        <Grid container justifyContent='center' mt={3}>
          <Grid
            item
            mr={1}
            pr={1}
            sx={{ borderRight: '1px solid #C0C0C0', cursor: 'pointer' }}
          >
            <Body2
              fontSize={16}
              onClick={() => setTimeLineFilter('all')}
              fontWeight={timeLineFilter === 'all' ? 700 : 500}
            >
              {t('All')}
            </Body2>
          </Grid>
          <Grid
            item
            mr={1}
            pr={1}
            sx={{ borderRight: '1px solid #C0C0C0', cursor: 'pointer' }}
          >
            <Body2
              fontSize={16}
              onClick={() => setTimeLineFilter('appointment')}
              fontWeight={timeLineFilter === 'appointment' ? 700 : 500}
            >
              {t('Appointment')}
            </Body2>
          </Grid>
          <Grid
            item
            mr={1}
            pr={1}
            sx={{ borderRight: '1px solid #C0C0C0', cursor: 'pointer' }}
          >
            <Body2
              fontSize={16}
              onClick={() => setTimeLineFilter('invoice')}
              fontWeight={timeLineFilter === 'invoice' ? 700 : 500}
            >
              {t('Sales')}
            </Body2>
          </Grid>
          <Grid item sx={{ cursor: 'pointer' }}>
            <Body2
              fontSize={16}
              onClick={() => setTimeLineFilter('note')}
              fontWeight={timeLineFilter === 'note' ? 700 : 500}
            >
              {t('Notes')}
            </Body2>
          </Grid>
        </Grid>

      </Box>


      {
        (!isLoading && data?.maxItemsCount === 0) && (
          <Body1
            sx={{
              color: (theme) => theme.palette.text.primary,
              fontSize: '20px',
              fontWeight: 500,
              py: 3,
            }}
          >
            {t('They aren’t any entries to this timeline yet.')}
          </Body1>
        )
      }

      {
        timeLines.map((timeLine) => {
          return timeLine?.type === 'note' ? (
            <TimeLineEntryBox timeLine={timeLine} />
          ) : timeLine?.type === 'invoice' ? (
            <TimeLineCompleted timeLine={timeLine} />
          ) : (
            <TimeLineAppointment timeLine={timeLine} />
          );
        })
      }


      {(!data || (data?.lastPage ?? 0) > (data?.currentPage ?? 0)) && (
        <Button
          loading={loading}
          sx={{
            width: '100%',
            height: '40px',
            mt: 1,
            mb: 5,
          }}
          variant='outlined'
          onClick={() => {
            setPage((data?.currentPage ?? 0) + 1);
            setLoading(true);
          }}
        >{t('Load More')}</Button>
      )}
    </>
  );
};
