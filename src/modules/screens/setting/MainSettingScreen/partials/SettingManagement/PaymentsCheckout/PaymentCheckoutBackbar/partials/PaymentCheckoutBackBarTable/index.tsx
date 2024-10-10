import {
  Box,
  Button,
  Pagination,
  Paper,
  styled,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  Typography,
} from '@mui/material';
import { allBackbarProps } from 'apis/settings/backbar/backBarApi';
import {
  useAllBackBar,
  useDeleteBackBar,
} from 'apis/settings/backbar/useBackBar';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useTranslation } from 'react-i18next';

import { AddSvg, DeleteSvg, EditSvg } from '@flyksoft/icons/svg';
import { ShowSvg } from '@flyksoft/icons/svg/common/ShowSvg';
import { DropMenue } from '@flyksoft/modules/Components';
import AlertModal from '@flyksoft/modules/Components/Share/AlertModal';

import PaymentCheckoutNewBackbar from '../PaymentCheckoutBackBarNew';

const StyledDatePicker = styled(DatePicker)({
  width: '300px',
  padding: '10px',
  border: '1px solid #E0E0E0',
  borderRadius: '4px',
  fontSize: '14px',
});

const PaymentCheckoutBackBarTable = ({ setNewBackBar }: any) => {
  const [quaryBackbar, setQueryBackbar] = useState<allBackbarProps>({
    startDate: null,
    endDate: null,
    page: 1,
    itemCount: 15,
  });
  const [canDelete, setCanDelete] = useState({ showDialog: false, id: '' });
  const [canEdit, setCanEdit] = useState<{ showDialog: boolean; data?: any }>({
    showDialog: false,
  });
  const [canView, setcanView] = useState<{ showDialog: boolean; data?: any }>({
    showDialog: false,
  });
  const { t } = useTranslation();
  const {
    data,
    refetch,
    page,
    itemCount,
    handlePageChange,
    handleItemCountChange,
    handleDateRangeChange: handleApiDateRangeChange,
    totalPages,
    totalItems,
    isLoading,
  } = useAllBackBar(quaryBackbar);

  const deleteFunction = useDeleteBackBar();

  useEffect(() => {
    refetch();
  }, [quaryBackbar]);

  useEffect(() => {
    if (!canEdit.showDialog) {
      refetch();
    }
  }, [canEdit.showDialog]);

  const handleDateRangeChange = (dates: [Date | null, Date | null]) => {
    const [start, end] = dates;
    const newStartDate = start ? dayjs(start).format('YYYY-MM-DD') : null;
    const newEndDate = end ? dayjs(end).format('YYYY-MM-DD') : null;

    setQueryBackbar({
      ...quaryBackbar,
      startDate: newStartDate,
      endDate: newEndDate,
      page: 1, // Reset to first page when changing date range
    });

    handleApiDateRangeChange(newStartDate, newEndDate);
  };
  if (canView.showDialog) {
    return (
      <PaymentCheckoutNewBackbar
        viewMode={true}
        editItemID={canView.data.id}
        editItemDialog={() => {
          setcanView({ showDialog: false });
        }}
      ></PaymentCheckoutNewBackbar>
    );
  }
  if (canEdit.showDialog) {
    return (
      <PaymentCheckoutNewBackbar
        editItemID={canEdit.data.id}
        editItemDialog={() => {
          setCanEdit({ showDialog: false });
        }}
      ></PaymentCheckoutNewBackbar>
    );
  }
  return (
    <>
      <Box sx={{ pr: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
        <Box>
          <Typography
            variant='body1'
            color='initial'
            fontSize={13}
            sx={{
              color: '#808080',
              fontWeight: '500',
              display: 'inline-block',
              ml: '32px',
              mb: '8px',
              mr: '8px'
            }}
          >
            {t('Date Range')}
          </Typography>
          <StyledDatePicker
            selectsRange={true}
            startDate={quaryBackbar.startDate ? new Date(quaryBackbar.startDate) : null}
            endDate={quaryBackbar.endDate ? new Date(quaryBackbar.endDate) : null}
            onChange={handleDateRangeChange}
            isClearable={true}
            placeholderText="Select date range"
          />
        </Box>
        <TablePagination
          component="div"
          count={totalItems}
          page={page - 1}
          onPageChange={(_, newPage) => handlePageChange(newPage + 1)}
          rowsPerPage={itemCount}
          onRowsPerPageChange={(event) => handleItemCountChange(parseInt(event.target.value, 10))}
          rowsPerPageOptions={[5, 10, 15, 25, 50]}
        />
      </Box>
      <Button
        sx={{
          borderRadius: (theme) => theme.spacing(1.5),
          p: '0 !important' as any,
          fontSize: '14px !important',
          position: 'fixed',
          width: '50px',
          height: '50px',
          bottom: '30px',
          right: '70px',
        }}
        variant='contained'
        size='small'
        fullWidth
        onClick={() => {
          setNewBackBar(true);
        }}
      >
        <AddSvg />
      </Button>
      {canDelete.showDialog && (
        <AlertModal
          body={'Are you sure to delete this Backbar?'}
          title={'Delete BackBar'}
          submitText={'delete'}
          cancelText={'cancel'}
          onSubmit={async () => {
            await deleteFunction.mutateAsync(canDelete.id);
            refetch();
            setCanDelete({ showDialog: false, id: '' });
          }}
          onCancel={() => setCanDelete({ showDialog: false, id: '' })}
          isOpen={canDelete.showDialog}
          onClose={() => setCanDelete({ showDialog: false, id: '' })}
        ></AlertModal>
      )}

      <TableContainer component={Paper} sx={{ width: '100%' }}>
        <Table aria-label='simple table'>
          <TableHead
            sx={{
              width: '100%',
              '& th': {
                backgroundColor: (theme) => theme.palette.grey[100],
                fontSize: '14px',
                fontWeight: 600,
                color: (theme) => theme.palette.text.primary,
              },
            }}
          >
            <TableRow>
              <TableCell>{t('Backbar')}</TableCell>
              <TableCell>{t('Date')}</TableCell>
              <TableCell>{t('Qty')}</TableCell>
              <TableCell>{t('Total')}</TableCell>
              <TableCell></TableCell>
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
            {isLoading ? (
              <TableRow>
                <TableCell colSpan={5} align="center">Loading...</TableCell>
              </TableRow>
            ) : data && data.results.length <= 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center">No Data</TableCell>
              </TableRow>
            ) : (
              data &&
              data.results.map((item) => {
                return (
                  <TableRow key={item.id} onClick={() => { }}>
                    <TableCell># {item.backbarNumber}</TableCell>
                    <TableCell>
                      {dayjs(item.date).format('DD-MM-YYYY')}
                    </TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>{item.total}</TableCell>
                    <TableCell sx={{ textAlign: 'right' }}>
                      <DropMenue
                        verticalMenueSvg={true}
                        items={[
                          {
                            lable: 'View',
                            icon: (
                              <ShowSvg
                                sx={{
                                  width: '15px',
                                  height: '15px',
                                  mr: '16px',
                                }}
                              />
                            ),
                            onClick: () => {
                              setcanView({ data: item, showDialog: true });
                            },
                          },
                          {
                            lable: 'Edit',
                            icon: (
                              <EditSvg
                                sx={{
                                  width: '15px',
                                  height: '15px',
                                  mr: '16px',
                                }}
                              />
                            ),
                            onClick: () => {
                              setCanEdit({ data: item, showDialog: true });
                            },
                          },
                          {
                            lable: 'Delete',
                            icon: (
                              <DeleteSvg
                                sx={{
                                  width: '15px',
                                  height: '15px',
                                  mr: '16px',
                                }}
                              />
                            ),
                            onClick: async () => {
                              setCanDelete({ showDialog: true, id: item.id });
                            },
                          },
                        ]}
                      />
                    </TableCell>
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </TableContainer>

      <Pagination
        count={totalPages}
        page={page}
        onChange={(_, newPage) => handlePageChange(newPage)}
        sx={{ mt: 2, display: 'flex', justifyContent: 'center' }}
      />


    </>
  );
};

export default PaymentCheckoutBackBarTable;