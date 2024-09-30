import {
  Box,
  Pagination,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material';
import { useGetPaginatedTimeClocks } from 'apis/settings/timeClockApis';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSearchParams } from 'react-router-dom';
import { TTimeClock } from 'types/TTimeClock';

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { AddBottomButton } from '@flyksoft/modules/Components';
import { GetPermissionModal } from '@flyksoft/modules/Components/GetPermissionModal/GetPermissionModal';

import { AppointmentDrawer } from './partials/AppointmentDrawer/AppointmentDrawer';
import { NewTimeDrawer } from './partials/NewTimeDrawer/NewTimeDrawer';
import TimeClockRow from './partials/TableOverview/partials/TimeClockRow';
import TimeClockSkeletonRow from './partials/TableOverview/partials/TimeClockSkeletonRow';
import { TimeDrawerAndFilter } from './partials/TimeDrawerAndFilter/TimeDrawerAndFilter';

export const TimeClockTable = () => {
  const theme = useTheme();
  const [searchParams, setSearchParams] = useSearchParams();
  const [newTimeDrawerOpen, setNewTimeDrawerOpen] = useState(false);
  const isMatch = useMediaQuery(theme.breakpoints.down('lg'));
  const [deleteModal, setDeleteModal] = useState<boolean>(false);
  const [reorderModal, setReorderModal] = useState<boolean>(false);
  const [selectedTimeClock, setSelectedTimeClock] = useState<
    TTimeClock | undefined
  >();
  const { timeClocks, isLoading, page, setPage, lastPage } =
    useGetPaginatedTimeClocks();
  const { t } = useTranslation();
  return (
    <>
      <Box
        sx={{
          borderRadius: (theme) => theme.spacing(2.5),
          boxShadow: (theme) => theme.shadows[11],
          backgroundColor: (theme) => theme.palette.grey[100],
          border: (theme) => `1.5px solid ${theme.palette.grey[300]}`,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'start',
        }}
        m={4}
      >
        <TimeDrawerAndFilter />
        <Box sx={{ flex: 1 }}>
          <TableContainer component={Paper}>
            <Table aria-label='simple table'>
              <TableHead
                sx={{
                  '& th': {
                    backgroundColor: (theme) => theme.palette.grey[100],
                    fontSize: '14px',
                    fontWeight: 600,
                    color: (theme) => theme.palette.text.primary,
                  },
                }}
              >
                <TableRow>
                  <TableCell>{t('Date')}</TableCell>
                  <TableCell>{t('Employee')}</TableCell>
                  <TableCell>{t('Location')}</TableCell>
                  <TableCell>{t('Clock-in')}</TableCell>
                  <TableCell>{t('Clock-Out')}</TableCell>
                  <TableCell>{t('Paid Hours')}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody
                sx={{
                  backgroundColor: (theme) => theme.palette.grey[100],
                  '& tr': {
                    '& td': {
                      fontSize: '13px',
                    },
                  },
                  '& th': {
                    fontSize: '16px',
                    fontWeight: '500',
                    color: (theme) => theme.palette.common.black,
                  },
                  width: '100%',
                  borderRadius: '0',
                  '& tr:nth-of-type(odd)': {
                    backgroundColor: (theme) => theme.palette.common.white,
                  },
                }}
              >
                {timeClocks?.results?.map((row) => {
                  console.log(row);
                  return (
                    <TimeClockRow
                      key={row.id}
                      item={row}
                      onClick={() => setSelectedTimeClock(row)}
                    />
                  )
                })}

                {isLoading &&
                  new Array(12)
                    .fill(0)
                    .map((_, index) => <TimeClockSkeletonRow key={index} />)}
              </TableBody>
            </Table>{' '}
            {!isLoading && !timeClocks?.results?.length && (
              <Typography sx={{ width: '100%', textAlign: 'center' }}>
                {t("There aren't any data with current filters")}
              </Typography>
            )}
            {!!lastPage && (
              <Box
                sx={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  pt: 4,
                  '& button': {
                    fontWeight: 600,
                  },
                }}
                mx={4}
                mb={4}
              >
                <Pagination
                  sx={{
                    '& .MuiPaginationItem-previousNext ': {
                      backgroundColor: '#FCFCFC !important',
                    },
                  }}
                  size={!isMatch ? 'large' : 'medium'}
                  page={page}
                  onChange={(_, value) => setPage(value)}
                  count={lastPage}
                  shape='rounded'
                />
                <AddBottomButton onclick={() => setNewTimeDrawerOpen(true)} />
              </Box>
            )}
            <GetPermissionModal
              open={deleteModal}
              onPermission={() => setDeleteModal(false)}
              onCancelation={() => setDeleteModal(false)}
              onClose={() => setDeleteModal(false)}
              title={t('Delete Purchase Order')}
              subtitle={t(
                'Are you sure you want to delete this purchase order?'
              )}
              permButtonText={t('confirm')}
            />
            <GetPermissionModal
              open={reorderModal}
              onPermission={() => setReorderModal(false)}
              onCancelation={() => setReorderModal(false)}
              onClose={() => setReorderModal(false)}
              title={t('Reorder Purchase Order')}
              subtitle={t(
                'Are you sure you want to reorder this purchase order?'
              )}
              permButtonText={t('Reorder')}
            />
            <AppointmentDrawer
              onEdit={(id) => {
                setNewTimeDrawerOpen(true);
                setSelectedTimeClock(undefined);
                searchParams.set('id', id);
                setSearchParams(searchParams);
              }}
              selectedTimeClock={selectedTimeClock}
              onClose={() => setSelectedTimeClock(undefined)}
            />
          </TableContainer>
        </Box>

        <NewTimeDrawer
          open={newTimeDrawerOpen}
          onClose={() => setNewTimeDrawerOpen(false)}
        />
      </Box>
    </>
  );
};
