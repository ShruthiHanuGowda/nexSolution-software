import { DeleteSvg, EditSvg } from '@flyksoft/icons/svg';
import { DropMenue } from '@flyksoft/modules/Components';
import AlertModal from '@flyksoft/modules/Components/Share/AlertModal';

import { Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow } from '@mui/material';
import { allBackbarProps } from 'apis/settings/backbar/backBarApi';
import { useAllBackBar, useDeleteBackBar } from 'apis/settings/backbar/useBackBar';
import dayjs from 'dayjs';
import { useEffect, useState } from 'react';
import PaymentCheckoutNewBackbar from '../PaymentCheckoutBackBarNew';

const PaymentCheckoutBackBarTable = () => {
  const [quaryBackbar, setQueryBackbar] = useState<allBackbarProps>({
    startDate: '',
    endDate: '',
    page: 1,
    itemCount: 15,
  })
  const [canDelete, setCanDelete] = useState({ showDialog: false, id: '' })
  const [canEdit, setCanEdit] = useState<{ showDialog: boolean, data?: any }>({ showDialog: false })

  const { data, refetch } = useAllBackBar(quaryBackbar)

  const deleteFunction = useDeleteBackBar()

  useEffect(() => {
    refetch()
  }, [])
  if (canEdit.showDialog) {
    return <PaymentCheckoutNewBackbar editItemID={canEdit.data.id} editItemDialog={() => { setCanEdit({ showDialog: false }) }}></PaymentCheckoutNewBackbar>
  }
  return (
    <>
      {canDelete.showDialog &&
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
      }

      <TableContainer component={Paper}>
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
              <TableCell>Backbar#</TableCell>
              <TableCell>Date</TableCell>
              <TableCell>Qty</TableCell>
              <TableCell>Total</TableCell>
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
            {data && data.results.length <= 0 ?
              <TableRow
                key={"index0"}>
                <TableCell colSpan={4} sx={{ textAlign: 'center' }}>no Data</TableCell>
              </TableRow>
              :
              data && data.results.map((item) => {
                return (
                  <TableRow
                    key={item.id}
                    onClick={() => { }}
                  >
                    <TableCell>{item.backbarNumber}</TableCell>
                    <TableCell>{dayjs(item.date).format('MMMM D, YYYY')}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>{item.total}</TableCell>
                    <TableCell>
                      <DropMenue
                        items={[
                          {
                            lable: 'Delete',
                            icon: <DeleteSvg />,
                            onClick: async () => {
                              setCanDelete({ showDialog: true, id: item.id });
                            },
                          },
                          {
                            lable: 'Edit/View',
                            icon: <EditSvg />,
                            onClick: () => {
                              setCanEdit({ data: item, showDialog: true });
                            },
                          },
                        ]}
                      /></TableCell>

                  </TableRow>
                );
              })
            }


          </TableBody>
        </Table>
      </TableContainer>
    </>

  )
}

export default PaymentCheckoutBackBarTable