import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useGetPaginatedTimeClocks } from 'apis/settings/timeClockApis';

import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design';
import { GetPermissionModal } from '@flyksoft/modules/Components/GetPermissionModal/GetPermissionModal';

import { AppointmentDrawer } from '../AppointmentDrawer/AppointmentDrawer';

import TimeClockRow from './partials/TimeClockRow';

export const TableOverview = () => {
  const navigate = useNavigate();
  const [deleteModal, setDeleteModal] = useState<boolean>(false);
  const [reorderModal, setReorderModal] = useState<boolean>(false);
  const [appointmentDrawerOpen, setAppointmentDrawer] = useState(false);
  const [filters, setFilters] = useState<{
    employee?: string;
    startDate?: string;
    endDate?: string;
    query?: string;
    itemCount?: string;
  }>({
    employee: undefined,
    startDate: undefined,
    endDate: undefined,
    query: undefined,
    itemCount: undefined,
  });

  const { timeClocks } = useGetPaginatedTimeClocks(filters);

  return (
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
            <TableCell>Date</TableCell>
            <TableCell>Employee</TableCell>
            <TableCell>Location</TableCell>
            <TableCell>Clock-in</TableCell>
            <TableCell>Clock-Out</TableCell>
            <TableCell>Paid Hours</TableCell>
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
            borderRadius: '0',
            '& tr:nth-of-type(odd)': {
              backgroundColor: (theme) => theme.palette.common.white,
            },
          }}
        >
          {timeClocks?.results?.map((row) => (
            <TimeClockRow
              key={row.id}
              item={row}
              onClick={() => setAppointmentDrawer(true)}
            />
          ))}
        </TableBody>
      </Table>
      <GetPermissionModal
        open={deleteModal}
        onPermission={() => setDeleteModal(false)}
        onCancelation={() => setDeleteModal(false)}
        onClose={() => setDeleteModal(false)}
        title='Delete Purchase Order'
        subtitle='Are you sure you want to delete this purchase order?'
        permButtonText='confirm'
      />
      <GetPermissionModal
        open={reorderModal}
        onPermission={() => setReorderModal(false)}
        onCancelation={() => setReorderModal(false)}
        onClose={() => setReorderModal(false)}
        title='Reorder Purchase Order'
        subtitle='Are you sure you want to reorder this purchase order?'
        permButtonText='Reorder'
      />
      <AppointmentDrawer
        open={appointmentDrawerOpen}
        onClose={() => setAppointmentDrawer(false)}
      />
    </TableContainer>
  );
};
