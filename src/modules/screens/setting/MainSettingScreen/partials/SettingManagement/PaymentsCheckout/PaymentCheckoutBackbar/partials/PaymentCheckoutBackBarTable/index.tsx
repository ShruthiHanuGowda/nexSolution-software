import {
  Button,
  Paper,
  styled,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { DatePicker } from '@mui/x-date-pickers';
import { allBackbarProps } from 'apis/settings/backbar/backBarApi';
import {
  useAllBackBar,
  useDeleteBackBar,
} from 'apis/settings/backbar/useBackBar';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { AddSvg, DeleteSvg, EditSvg } from '@flyksoft/icons/svg';
import { ShowSvg } from '@flyksoft/icons/svg/common/ShowSvg';
import { DropMenue } from '@flyksoft/modules/Components';
import AlertModal from '@flyksoft/modules/Components/Share/AlertModal';

import PaymentCheckoutNewBackbar from '../PaymentCheckoutBackBarNew';

const StyledDatePicker = styled(DatePicker)({
  flexShrink: 0,
  width: '245px',
  border: 'none',
  '& .MuiInputBase-root': {
    borderColor: '#E0E0E0',
  },
  '& .MuiInputBase-root input': {
    padding: '11px 14px',
    borderColor: '#E0E0E0',
  },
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
  const { data, refetch } = useAllBackBar(quaryBackbar);

  const deleteFunction = useDeleteBackBar();

  useEffect(() => {
    refetch();
  }, []);

  useEffect(() => {
    if (!canEdit.showDialog) {
      refetch();
    }
  }, [canEdit.showDialog]);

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
      <Typography
        variant='body1'
        color='initial'
        fontSize={13}
        sx={{
          color: '#808080',
          fontWeight: '500',
          display: 'inline-block',
          ml: '32px',
          mb: '32px',
        }}
      >
        {t('Date')}
        <StyledDatePicker
          sx={{
            width: '100%',
            mt: '8px',
            bgcolor: 'white',
            fontSize: '14px',
            borderColor: (theme) => theme.palette.grey['200'],
            '& .MuiInputBase-root input': {
              padding: '11px 14px',
              borderColor: (theme) => theme.palette.grey['200'],
              fontSize: '14px',
            },
            '& .MuiButtonBase-root': {
              margin: '-14px',
              padding: '5px',
              border: 'none',
              boxShadow: 'none',
            },
          }}
          name={'startDate'}
          // value={dayjs(date).format('YYYY-MM-DD')}
          format='YYYY-MM-DD'
          // value={editItemID ? backbarDataEdit && backbarDataEdit.date : ''}
          // defaultValue={'June 20, 2024'}

          // defaultValue={editItemID ? backbarDataEdit && backbarDataEdit.date : ''}
          onChange={(e: any) => {
            setQueryBackbar({
              ...quaryBackbar,
              startDate: dayjs(e).format('YYYY-MM-DD'),
              endDate: dayjs(e).format('YYYY-MM-DD'),
            });
          }}
        />
      </Typography>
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
            {data && data.results.length <= 0 ? (
              <TableRow key={'index0'}>
                <TableCell colSpan={4} sx={{ textAlign: 'center' }}>
                  no Data
                </TableCell>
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
    </>
  );
};

export default PaymentCheckoutBackBarTable;
