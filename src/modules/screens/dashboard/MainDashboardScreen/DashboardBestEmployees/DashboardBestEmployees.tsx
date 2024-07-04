import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useDashBoardTopEmployees } from 'apis/Dashboard/useDashboard';
import dayjs from 'dayjs';

import { Body2, Box, H5, Hidden, Overline, Subtitle3 } from '@flyksoft/design';
import { ArrowLeft, ArrowRight } from '@flyksoft/icons/index';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';

import { DashboardBestEmployeesTable } from './partials/DashboardBestEmployeesTable';
import { DshboardBestEmployeesTabelMobile } from './partials';

export const DashboardBestEmployees = () => {
  const [query, setQuery] = useState<{
    startDate: string;
    endDate?: string;
    page?: number;
    itemCount?: number;
  }>({
    startDate: dayjs(new Date()).format('YYYY-MM-DD'),
    endDate: dayjs(new Date().getTime() - 24 * 60 * 60 * 1000).format(
      'YYYY-MM-DD'
    ),
    page: 1,
    itemCount: 6,
  });
  const { data, isLoading } = useDashBoardTopEmployees(
    query.startDate,
    query.endDate,
    query.page,
    query.itemCount
  );
  const { t } = useTranslation();

  if (isLoading) {
    return <Loading></Loading>;
  }
  return (
    <Box
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        p: { xs: 2, lg: 4 },
        pr: { xs: 1, lg: 8 },
      }}
    >
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          mb: 2,
        }}
      >
        <Hidden lgDown>
          <H5 sx={{ fontWeight: '600' }}>{t('The Best Employees')}</H5>
        </Hidden>
        <Hidden lgUp>
          <Body2 sx={{ fontWeight: '600' }}>{t('The Best Employees')}</Body2>
        </Hidden>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <ArrowLeft />
          <Hidden lgDown>
            <Subtitle3>
              {dayjs(query.startDate).format('ll')} -{' '}
              {dayjs(query.endDate).format('ll')}{' '}
            </Subtitle3>
          </Hidden>
          <Hidden lgUp>
            <Overline>
              {dayjs(query.startDate).format('ll')} -{' '}
              {dayjs(query.endDate).format('ll')}{' '}
            </Overline>
          </Hidden>

          <ArrowRight />
        </Box>
      </Box>
      <Hidden lgDown>
        {data && <DashboardBestEmployeesTable data={data} />}
      </Hidden>
      <Hidden lgUp>
        <Box
          sx={{
            display: 'grid',
            gap: 2,
          }}
        >
          <DshboardBestEmployeesTabelMobile />
          <DshboardBestEmployeesTabelMobile />
          <DshboardBestEmployeesTabelMobile />
        </Box>
      </Hidden>
    </Box>
  );
};
