import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Select, Typography } from '@mui/material';
import { LineChart } from '@mui/x-charts';
import { useDashBoardsalesGraph } from 'apis/Dashboard/useDashboard';
import dayjs from 'dayjs';

import { Body2, Box, H5, MenuItem, Subtitle3 } from '@flyksoft/design';
import { ArrowLeft, ArrowRight } from '@flyksoft/icons/svg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { DateMenu } from '@flyksoft/modules/screens/reports/MainReportsScreen/partials/ReportManagement/partials/SalesReport/partials/Filter/DateMenu';

const data12 = [700, 200, 300, 900, 600, 650, 300, 0, 0];
const xData = [
  'Nov,5 ',
  'Nov,6 ',
  'Nov,7 ',
  'Nov,8 ',
  'Nov,9 ',
  'Nov,10 ',
  'Nov,11 ',
  'Nov,12 ',
  'Nov,12 ',
];
export const DashboardSalesGraph = () => {
  const datePicker = useRef<HTMLDivElement | null>(null);
  const [showFilter, setShowFilter] = useState(false);
  // const boxRef = useRef();
  const [date, setDate] = useState<{
    startDate: string;
    endDate: string | null;
  }>({ startDate: dayjs(new Date()).format('YYYY-MM-DD'), endDate: null });
  const { data, isLoading, refetch } = useDashBoardsalesGraph(
    date.startDate,
    date.endDate
  );

  const { t } = useTranslation();

  useEffect(() => {
    refetch();
  }, [date.startDate]);
  if (isLoading) {
    <Loading></Loading>;
  }
  return (
    <Box
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        p: { xs: 1.5, lg: 2 },
        pr: { xs: 1.5, lg: 8 },
        pt: { xs: 1.5, lg: 4 },
      }}
    >
      <H5
        sx={{
          pb: 2,
        }}
      >
        {t('Sales Graph')}
      </H5>
      <Box
        sx={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          pb: 3,
        }}
      >
        <Box position={'relative'}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
              fontSize: 13,
            }}
            mb={1}
          >
            {t('Date')}
          </Body2>
          <Select
            onChange={(value: any) => {
              setDate({ endDate: '', startDate: value.target.value });
            }}
            ref={datePicker}
            value={`${date.startDate}${date.endDate && date.endDate}`}
            fullWidth
            sx={{ minWidth: '300px' }}
            // ref={boxRef}
          >
            <MenuItem
              sx={{ display: 'none' }}
              value={date.startDate + date.endDate}
            >{`${String(dayjs(date.startDate).format('YYYY-MM-DD')) + String(date.endDate ? ' to ' + dayjs(date.endDate).format('YYYY-MM-DD') : '')}`}</MenuItem>

            {[
              {
                value: `${dayjs(new Date()).format('YYYY-MM-DD')}`,
                lable: `Today(${dayjs(new Date()).format('DD-MM-YYYY')})`,
              },

              {
                value: `${String(dayjs(new Date()).format('YYYY-MM-DD'))}`,
                lable: `Today(${dayjs(new Date()).format('DD-MM-YYYY')})`,
              },

              {
                value: `${dayjs(new Date().getTime() - 24 * 60 * 60 * 1000).format('YYYY-MM-DD')}`,
                lable: `Yesterday(${dayjs(new Date().getTime() - 24 * 60 * 60 * 1000).format('DD-MM-YYYY')})`,
              },

              {
                // value: `${(startDate !== '' && endDate !== '') ? 'Custom Time : ' + String(dayjs(startDate).format('YYYY-MM-DD') + ' to ' + dayjs(endDate).format('YYYY-MM-DD')) : 'Custom Time Period'}`,
                lable: 'Custom Time Period',
                value: 'Custom Time Period',
              },
            ].map((i) => (
              <MenuItem
                value={i.value}
                onClick={() => {
                  i.value.startsWith('Custom Time') && setShowFilter(true);
                }}
              >
                {i.lable}
              </MenuItem>
            ))}
          </Select>
          <Typography variant='caption' color='initial'>
            {/* {date.startsWith('Custom Time') && 'Custom Time : ' + String(dayjs(startDate).format('YYYY-MM-DD') + ' to ' + dayjs(endDate).format('YYYY-MM-DD'))} */}
          </Typography>
          {showFilter && (
            <DateMenu
              handleClose={() => {
                setShowFilter(false), refetch();
              }}
              boxRef={datePicker}
              menueId='my secondary id'
              startDate={date.startDate}
              handleStartDate={(val) => {
                console.log(val), setDate({ ...date, startDate: val });
              }}
              endData={date.endDate ? date.endDate : ''}
              handleEndData={(val) => {
                console.log(val);
                setDate({ ...date, endDate: val });
              }}
            />
          )}
        </Box>
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            gap: 1,
          }}
        >
          <Subtitle3 sx={{ fontFamily: 'Quicksand' }}>
            {t('Appointment')}: {data?.appointmentCount}
          </Subtitle3>
          <Subtitle3 sx={{ fontFamily: 'Quicksand' }}>
            {t('Appointment Value')}: {data?.totalValue} {data?.currencyType}
          </Subtitle3>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, pb: 4 }}>
        {date.endDate && <ArrowLeft />}
        <Subtitle3>
          {dayjs(date.startDate).format('ll')}{' '}
          {date.endDate && ' - ' + dayjs(date.endDate).format('ll')}
        </Subtitle3>
        {date.endDate && <ArrowRight />}
      </Box>

      {data && data?.results.length > 0 && (
        <LineChart
          sx={{
            '& .MuiAreaElement-series-dash-chart': {
              fill: "url('#myGradient')",
            },
            '& .MuiLineElement-root': {
              stroke: (theme) => theme.palette.secondary.main,
            },
            '& .MuiHighlightElement-root': {
              fill: (theme) => theme.palette.common.white,
              stroke: (theme) => theme.palette.secondary.main,
              height: '20px',
              r: '9px',
              strokeWidth: ' 3px',
            },
          }}
          yAxis={[{ data: data?.results.map((item) => item.price) }]}
          xAxis={[
            {
              data: data?.results.map((item) => item.date),
              scaleType: 'point',
            },
          ]}
          series={[
            {
              data: data?.results.map((item) => item.price),
              showMark: false,
              area: true,
              curve: 'linear',
              id: 'dash-chart',
            },
          ]}
          height={300}
          margin={{ top: 10, bottom: 20 }}
        >
          <defs>
            <linearGradient id='myGradient' gradientTransform='rotate(90)'>
              <stop stop-color='#E85F8B' />
              <stop offset='1' stop-color='#FB90B0' stopOpacity='0' />
            </linearGradient>
          </defs>
        </LineChart>
      )}
    </Box>
  );
};
