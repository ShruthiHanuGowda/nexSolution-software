import { Body1, Body2, Drawer, Subtitle2 } from '@flyksoft/design';
import {
  Box,
  ButtonBase,
  Grid,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@flyksoft/design/components/importer';
import { FC, useEffect, useState } from 'react';

import { ClockSvg, EditSvg } from '@flyksoft/icons/svg';
import { DropMenue } from '@flyksoft/modules/Components/DropMenue/DropMenue';
import AlertModal from '@flyksoft/modules/Components/Share/AlertModal';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';
import { deleteGiftCards } from 'apis/settings/giftCards/getGiftCards';
import { convertToDateString } from 'helpers/date';
import { useAtom, useSetAtom } from 'jotai';
import { GiftCardsDetailsProps } from 'types/Setting/GiftCards/giftCards';
import { giftCardEditingAccess } from '../../GiftCardsTable';
import { GiftCardSendEmail } from '../GiftCardSendEmail/GiftCardSendEmail';

interface GiftCardDetailsDrawerProps {
  dataLoading: boolean;
  data?: GiftCardsDetailsProps;
  open: boolean;
  onClose: any;
}
export const GiftCardDetailsDrawer: FC<GiftCardDetailsDrawerProps> = ({
  dataLoading,
  data,
  open,
  onClose,
}) => {
  const setAlert = useSetAtom(alertAtom);
  const [giftCardEditing, setgiftCardEditing] = useAtom(giftCardEditingAccess);
  const [deleteGiftCardAction, setdeleteGiftCardAction] = useState<{ showDialog: boolean, giftcardId?: string }>({ showDialog: false, giftcardId: String(data?.id) })
  const [sendEmailGiftCardAction, setsendEmailGiftCardAction] = useState<{ showDialog: boolean, giftcardId: string }>({ showDialog: false, giftcardId: String(data?.id) })
  const DropMenueItems = [
    {
      lable: 'Send Digital Gift card',
      icon: <></>,
      onClick: () => { setsendEmailGiftCardAction({ ...sendEmailGiftCardAction, showDialog: true }) },
    },
    {
      lable: 'Delete',
      icon: <></>,
      onClick: () => setdeleteGiftCardAction({ showDialog: true, giftcardId: data?.id }),
    }
  ];
  useEffect(() => {
    if (data) {
      setdeleteGiftCardAction({ ...deleteGiftCardAction, giftcardId: String(data?.id) })
      setsendEmailGiftCardAction({ ...sendEmailGiftCardAction, giftcardId: String(data?.id) })
    }

  }, [data])
  const deleteGiftCardFunction = async () => {
    try {
      await deleteGiftCards(String(deleteGiftCardAction.giftcardId))
      setdeleteGiftCardAction({ giftcardId: undefined, showDialog: false });
      onClose()
      setAlert({
        open: true,
        message: `GiftCard delete successfully!`,
        severity: 'success',
      });
    } catch (error) {
      setAlert({
        open: true,
        message: `Error in detele GiftCard!`,
        severity: 'error',
      });
    }
  }

  return (
    <>
      <Drawer
        sx={{
          '.MuiPaper-root': {
            width: { lg: '360px', xs: '100%' },
          },
        }}
        anchor='right'
        open={open}
        onClose={onClose}
      >
        {dataLoading ? (
          <Loading />
        ) : (
          <Box
            sx={{
              pl: { lg: 3, xs: 2 },
              pt: { lg: 5, xs: 2 },
              pr: { lg: 3, xs: 2 },
            }}
            role='presentation'
          >
            <Box
              sx={{
                display: 'flex',
                gap: 3,
                pb: { lg: 5, xs: 4 },
                justifyContent: 'space-between'
              }}
            >
              {/* <ButtonBase onClick={props.onClose}>
              <CloseSvg />
            </ButtonBase> */}
              <Subtitle2 className=''>Gift Card</Subtitle2>
              <div>

                <DropMenue items={DropMenueItems} verticalMenueSvg={false} />

                {/* </DropMenue> */}
                <ButtonBase sx={{ ml: "16px" }} onClick={() => { setgiftCardEditing({ giftId: String(data?.id), showModal: true }) }} >
                  <EditSvg />
                </ButtonBase>
              </div>
            </Box>

            <Grid>
              <Grid item lg={12} mb={3}>
                <Body1
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 300,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  Number
                </Body1>

                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  {data?.code}
                </Body2>
              </Grid>
              <Grid item lg={12} mb={3}>
                <Body1
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 300,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  Balance
                </Body1>

                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  {data?.balance}
                </Body2>
              </Grid>
              <Grid item lg={12} mb={3}>
                <Body1
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 300,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  Owner by
                </Body1>

                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  {data?.customer?.firstName} {data?.customer?.lastName}
                </Body2>
              </Grid>
              <Grid item lg={12} mb={3}>
                <Body1
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 300,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  Purchased for
                </Body1>

                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  {data?.purchaseBy?.firstName} {data?.purchaseBy?.lastName}
                </Body2>
              </Grid>
              <Grid item lg={12} mb={3}>
                <Body1
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 300,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  notes
                </Body1>

                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  {data?.note}
                </Body2>
              </Grid>
              <Grid item lg={12} mb={3}>
                <Body1
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  History
                </Body1>
                <Box
                  sx={{
                    borderColor: 'grey.100',
                    border: 1,
                    borderRadius: '5px',
                  }}
                >
                  <TableContainer component={Paper} style={{ width: '100%' }}>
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
                          <TableCell>Type</TableCell>
                          <TableCell>Change</TableCell>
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
                            backgroundColor: (theme) =>
                              theme.palette.common.white,
                          },
                        }}
                      >
                        {data?.usageHistory.map((history) => {
                          return (
                            <TableRow>
                              <TableCell>
                                {convertToDateString(history.date)}
                              </TableCell>
                              <TableCell>{history.type}</TableCell>
                              <TableCell>{history.amount}</TableCell>
                            </TableRow>
                          );
                        })}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Box>
              </Grid>
              <Grid item lg={12} mb={3}>
                <Body1
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 300,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  Details
                </Body1>

                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 500,
                    fontSize: 13,
                    display: 'flex',
                    justifyItems: 'center',
                    alignItems: 'center',
                  }}
                  mb={1}
                >
                  <ClockSvg
                    sx={{ width: '16px', height: '16px', marginRight: '24px' }}
                  />
                  Created on {convertToDateString(data?.createdAt || '')}
                </Body2>
              </Grid>
              {/* <Box
              mt={20}
              sx={{
                display: 'flex',
                justifyContent: 'center',
                gap: 2,
                py: 4,
              }}
            >
              <Button variant='outlined' type='reset'>
                Cancel
              </Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                type='submit'
              >
                Apply
              </Button>
            </Box> */}
            </Grid>
          </Box>
        )}
      </Drawer>



      {deleteGiftCardAction.showDialog && (
        <AlertModal
          body={'Are you sure to delete this Gift card?'}
          title={'Delete Gift Card'}
          submitText={'delete'}
          cancelText={'cancel'}
          onSubmit={deleteGiftCardFunction}
          onCancel={() => setdeleteGiftCardAction({ ...deleteGiftCardAction, showDialog: false })}
          isOpen={deleteGiftCardAction.showDialog}
          onClose={() => setdeleteGiftCardAction({ ...deleteGiftCardAction, showDialog: false })}
        ></AlertModal >
      )}

      {sendEmailGiftCardAction.showDialog && <GiftCardSendEmail GiftCardId={sendEmailGiftCardAction.giftcardId} open={sendEmailGiftCardAction.showDialog} onClose={() => setsendEmailGiftCardAction({ ...sendEmailGiftCardAction, showDialog: false })} />}
    </>
  );
};

