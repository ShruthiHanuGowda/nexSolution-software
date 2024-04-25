import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { useGetTimeLines } from 'apis/Customer/customerApi';
import { atom, useAtom } from 'jotai';

import { Body1, Body2 } from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';

import {
  TimeLineAppointment,
  TimeLineCompleted,
  TimeLineEntryBox,
  TimeLineEntryForm,
} from './partials';

export const timeLineFilterAtom = atom<string>('all');

export const TimeLineTab = () => {
  const [timeLineFilter, setTimeLineFilter] = useAtom(timeLineFilterAtom);
  const { id } = useParams();
  const [page, setPage] = useState(1);
  const [timeLines, setTimeLines] = useState([]);
  const loadMoreRef = useRef<HTMLDivElement>(null);
  const [filteredTimeLines, setFilteredTimeLines] = useState([]);
  const { data, isLoading } = useGetTimeLines(id, BRANCH_ID, page);

  console.log('timeLines', timeLines);
  useEffect(() => {
    if (data) {
      setTimeLines((oldTimeLines) => [...oldTimeLines, ...data.results]);
    }
  }, [data]);
  useEffect(() => {
    if (timeLineFilter === 'all') {
      setFilteredTimeLines(timeLines);
    } else {
      setFilteredTimeLines(
        timeLines.filter((timeline) => timeline.type === timeLineFilter)
      );
    }
  }, [timeLineFilter, timeLines]);

  const hasMore = Math.ceil(data?.maxItemsCount / 100) > page;
  console.log('page', page);
  useEffect(() => {
    if (isLoading || !hasMore) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setPage((prevPage) => prevPage + 1);
      }
    });
    if (loadMoreRef.current) {
      observer.observe(loadMoreRef.current);
    }
    return () => {
      if (loadMoreRef.current) {
        observer.unobserve(loadMoreRef.current);
      }
    };
  }, [isLoading, hasMore]);

  if (isLoading) {
    return <Loading />;
  }

  return (
    <>
      <TimeLineEntryForm />
      <Grid item mt={5}>
        <Body2 fontSize={16} fontWeight={500} sx={{ textAlign: 'center' }}>
          Filter by:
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
            All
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
            Appointment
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
            Sales
          </Body2>
        </Grid>
        <Grid item sx={{ cursor: 'pointer' }}>
          <Body2
            fontSize={16}
            onClick={() => setTimeLineFilter('note')}
            fontWeight={timeLineFilter === 'note' ? 700 : 500}
          >
            Notes
          </Body2>
        </Grid>
      </Grid>
      {data?.maxItemsCount === 0 ? (
        <Body1
          sx={{
            color: (theme) => theme.palette.text.primary,
            fontSize: '20px',
            fontWeight: 500,
            py: 3,
          }}
        >
          They aren’t any entries to this timeline yet.
        </Body1>
      ) : (
        filteredTimeLines?.reverse().map((timeLine) => {
          return timeLine?.type === 'note' ? (
            <TimeLineEntryBox timeLine={timeLine} />
          ) : timeLine?.type === 'invoice' ? (
            <TimeLineCompleted timeLine={timeLine} />
          ) : (
            <TimeLineAppointment timeLine={timeLine} />
          );
        })
      )}
      {hasMore && <div ref={loadMoreRef}>Load more...</div>}

      {/* <TimeLineEntryBox />
      <TimeLineCompleted />
      <TimeLineBook />
      <TimeLineAppointment /> */}
    </>
  );
};
