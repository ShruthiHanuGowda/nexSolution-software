import { Body2 } from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { DeleteSvg, EditSvg } from '@flyksoft/icons/svg';
import { DropMenue } from '@flyksoft/modules/Components';
import AlertModal from '@flyksoft/modules/Components/Share/AlertModal';
import { useTheme } from '@mui/system';
import {
  deleteGiftCardsPromote,
  getAllGiftCardsPromoteResponse,
} from 'apis/settings/promotions/getGiftCardsPromotion';
import dayjs from 'dayjs';
import { FC, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  QueryObserverResult,
  RefetchOptions,
  RefetchQueryFilters,
  useQueryClient,
} from 'react-query';
import { useNavigate } from 'react-router-dom';
import NewGiftPromotion from '../../../NewGiftPromotion/NewGiftPromotion';

interface promotionprops {
  data: getAllGiftCardsPromoteResponse['results'];
  refetchList: <TPageData>(
    options?: (RefetchOptions & RefetchQueryFilters<TPageData>) | undefined
  ) => Promise<QueryObserverResult<getAllGiftCardsPromoteResponse, unknown>>;
}

export const Promotion: FC<promotionprops> = ({ data, refetchList }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const [CanEdit, setCanEdit] = useState<{
    showDialog: boolean;
    data: getAllGiftCardsPromoteResponse['results'][0];
  }>({
    showDialog: false,
    data: {
      id: '',
      name: '',
      description: '',
      value: 0,
      price: 0,
      startDate: '',
      endDate: '',
    },
  });
  const [CanDelete, setCanDelete] = useState({ showDialog: false, id: '' });

  const handleClose = () => {
    queryClient.invalidateQueries(['giftCard', 'allGiftCardsPromotion', data])
    setCanEdit({
      showDialog: false,
      data: {
        id: '',
        name: '',
        description: '',
        value: 0,
        price: 0,
        startDate: '',
        endDate: '',
      },
    })
  }


  useEffect(() => {
    if (!CanEdit.showDialog) {
      refetchList();
    }
  }, [CanEdit.showDialog]);
  return (
    <>
      {CanDelete.showDialog && (
        <AlertModal
          body={'Are you sure to delete this Gift card?'}
          title={'Delete Gift Card promote'}
          submitText={'delete'}
          cancelText={'cancel'}
          onSubmit={async () => {
            await deleteGiftCardsPromote(CanDelete.id);
            refetchList();
            setCanDelete({ showDialog: false, id: '' });
          }}
          onCancel={() => setCanDelete({ showDialog: false, id: '' })}
          isOpen={CanDelete.showDialog}
          onClose={() => setCanDelete({ showDialog: false, id: '' })}
        ></AlertModal>
      )}
      {CanEdit.showDialog ? (
        <NewGiftPromotion
          EditData={CanEdit.data}
          onClose={handleClose}
        />
      ) : (
        <Grid item display={'flex'} gap={4} flexWrap={'wrap'}>
          {data &&
            data.map((item) => {

              return (
                <>
                  <Grid
                    p={2}
                    sx={{
                      borderRadius: (theme: any) => theme.spacing(2.5),
                      border: (theme: any) =>
                        `2px solid ${theme.palette.grey[200]}`,
                      backgroundColor: (theme: any) =>
                        theme.palette.background.paper,
                      width: '600px',
                      [theme.breakpoints.down('sm')]: {
                        width: 'auto',
                      },
                      height: 'fit-content',
                    }}
                    direction='column'
                    mt={4}
                  >
                    <Grid
                      item
                      sx={{ display: 'flex', justifyContent: 'space-between' }}
                    >
                      <Body2 fontWeight={600} fontSize={20} mt={2}>
                        {item.name}
                      </Body2>
                      <Box
                        sx={{
                          display: 'flex',
                          justifyContent: 'center',
                          alignItems: 'center',
                        }}
                      >
                        <DropMenue
                          items={[
                            {
                              lable: t('Delete'),
                              icon: <DeleteSvg />,
                              onClick: async () => {
                                setCanDelete({ showDialog: true, id: item.id });
                              },
                            },
                            {
                              lable: t('Edit'),
                              icon: <EditSvg />,
                              onClick: () => {
                                setCanEdit({ data: item, showDialog: true });
                              },
                            },
                          ]}
                        />
                      </Box>
                    </Grid>
                    <Grid item mt={3}>
                      <Body2
                        sx={{
                          color: '#808080',
                        }}
                        fontSize={16}
                        fontWeight={500}
                      >
                        {t('Description')}
                      </Body2>
                      <Body2 mt={1} fontSize={15}>
                        {item.description}
                      </Body2>
                    </Grid>
                    <Grid item mt={3}>
                      <Body2
                        sx={{
                          color: '#808080',
                        }}
                        fontSize={16}
                        fontWeight={500}
                      >
                        {t('Gift Card Value')}
                      </Body2>
                      <Body2 mt={1} fontSize={15}>
                        {item.value}
                      </Body2>
                    </Grid>
                    <Grid item mt={3}>
                      <Body2
                        sx={{
                          color: '#808080',
                        }}
                        fontSize={16}
                        fontWeight={500}
                      >
                        {t('Sale Price')}
                      </Body2>
                      <Body2 mt={1} fontSize={15}>
                        {item.price}
                      </Body2>
                    </Grid>
                    <Grid item mt={3}>
                      <Body2
                        sx={{
                          color: '#808080',
                        }}
                        fontSize={16}
                        fontWeight={500}
                      >
                        {t('Start Date')}
                      </Body2>
                      <Body2 mt={1} fontSize={15}>
                        {item.startDate &&
                          dayjs(item.startDate).format('DD-MM-YYYY')}
                      </Body2>
                    </Grid>
                    <Grid item mt={3}>
                      <Body2
                        sx={{
                          color: '#808080',
                        }}
                        fontSize={16}
                        fontWeight={500}
                      >
                        {t('End Date')}
                      </Body2>
                      <Body2 mt={1} fontSize={15}>
                        {item.endDate &&
                          dayjs(item.endDate).format('DD-MM-YYYY')}
                      </Body2>
                    </Grid>
                  </Grid>
                </>
              );
            })}
        </Grid>
      )}
    </>
  );
};
