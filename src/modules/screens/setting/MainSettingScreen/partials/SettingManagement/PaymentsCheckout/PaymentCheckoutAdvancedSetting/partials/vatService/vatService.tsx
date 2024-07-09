import { FC, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@mui/system';
import { VAtResult } from 'apis/settings/advanceSetting/advanceSettingApi';
import {
  useCreateVAT,
  useDeleteVAT,
  useGetVATList,
  useUpdateVAT,
} from 'apis/settings/advanceSetting/useAdvanceSettingApi';

import {
  Box,
  Button,
  Grid,
  InputText,
  Typography,
} from '@flyksoft/design/components';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { AddSquare, TrashSvg } from '@flyksoft/icons/svg';
import { EditButton } from '@flyksoft/modules/Components/EditButton/EditButton';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';

interface VatServiceProps {}
export const VatService: FC<VatServiceProps> = () => {
  const theme = useTheme();
  const [editMode, setEditMode] = useState<boolean>(false);
  const [VatList, setVatList] = useState<VAtResult['results']>([
    { amount: 0, id: '' },
  ]);
  const { data: getVATList, isLoading } = useGetVATList();
  const deleteVAT = useDeleteVAT();
  const createVAT = useCreateVAT();
  const updateVAT = useUpdateVAT();
  const { t } = useTranslation();
  const updateVatAmountAtIndex = (index: number, newAmount: number) => {
    setVatList((prevVatList) => {
      const newVatList = [...prevVatList]; // Create a copy of the current state
      if (newVatList[index]) {
        // Check if the index exists
        newVatList[index] = { ...newVatList[index], amount: newAmount }; // Update only the amount
      }
      return newVatList; // Return the new state
    });
  };
  useEffect(() => {
    if (getVATList) {
      setVatList(getVATList.results);
    }
  }, [getVATList]);

  // useEffect(() => {
  //   console.log({ VatList });
  // }, [VatList]);
  return (
    <Grid
      item
      p={'32px'}
      mb={2}
      lg={11}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '550px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={4}
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          {t('Vat for services & products')}
        </Body2>
        {!editMode && <EditButton onClick={() => setEditMode(true)} />}
      </Grid>
      <Grid item mt={2}>
        <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
          {t(
            'Select the vat percentage to be applied to the final price of services and products, separated by a comma.'
          )}
        </Body2>
      </Grid>
      {isLoading ? (
        <Loading />
      ) : editMode ? (
        <Grid container direction='column'>
          <Grid item mt={3}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              {t('Vat')}(%)
            </Body2>
            <Grid container mt={2}>
              {VatList &&
                VatList.map((vat, index) => {
                  return (
                    <Grid
                      item
                      mt={1}
                      sx={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        width: '100%',
                        gap: '16px',
                        alignItems: 'center',
                      }}
                    >
                      <InputText
                        value={VatList[index].amount}
                        key={`VatList[${index}]`}
                        type='number'
                        sx={{
                          borderColor: (theme) => theme.palette.grey['300'],
                        }}
                        onChange={(e) => {
                          if (vat.id !== '') {
                            updateVAT.mutateAsync({
                              id: vat.id,
                              amount: Number(e.target.value),
                            });
                          }
                          updateVatAmountAtIndex(index, Number(e.target.value));
                        }}
                        size='small'
                      />
                      <TrashSvg
                        sx={{ cursor: 'pointer' }}
                        onClick={() => {
                          deleteVAT.mutateAsync(vat.id);
                        }}
                      />
                    </Grid>
                  );
                })}
            </Grid>
          </Grid>
          <Grid
            container
            mt={3}
            sx={{ display: 'flex', justifyContent: 'space-between' }}
          >
            <Typography
              sx={{
                color: (theme) => theme.palette.primary.main,
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center', // Align items vertically in the center
                position: 'relative',
                zIndex: 1,
              }}
              fontSize={'14px'}
              fontWeight={'500'}
              onClick={() => {
                setVatList([...VatList, { id: '', amount: 0 }]);
              }}
            >
              <AddSquare sx={{ cursor: 'pointer', width: '15px', mr: '8px' }} />
              {t('Add tier')}
            </Typography>
          </Grid>
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
            <Button variant='outlined' onClick={() => setEditMode(false)}>
              {t('Cancel')}
            </Button>
            <Button
              sx={{ px: 4 }}
              variant='contained'
              onClick={async () => {
                createVAT.mutateAsync(VatList[VatList.length - 1].amount);
                setEditMode(false);
              }}
            >
              {t('Save')}
            </Button>
          </Box>
        </Grid>
      ) : (
        <Grid mt={3} item>
          <Body2 fontWeight={600} fontSize={16} sx={{ color: '#808080' }}>
            {t('Vat')}(%)
          </Body2>
          {VatList &&
            VatList.map((vatItem) => {
              return (
                <Body2 mt={2} fontWeight={500} fontSize={15}>
                  {vatItem.amount} %
                </Body2>
              );
            })}
        </Grid>
      )}
    </Grid>
  );
};
