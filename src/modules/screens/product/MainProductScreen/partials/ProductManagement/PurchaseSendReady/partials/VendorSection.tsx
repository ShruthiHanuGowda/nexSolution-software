import { Box } from '@mui/system';
import { useFormik } from 'formik';
import { atom, useAtom, useSetAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { purchaseVendorSchema } from 'schemas';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';

import { purchaseOrderAtom } from '../../NewPurchaseOrder';
import VendorInfo from '../VendorInfo';
import VendorInputForm from '../VendorInputForm';

export const purchaseVendorErrorAtom = atom<any>('');
const VendorSection = () => {
  const [purchaseOrder, setPurchaseOrder] = useAtom(purchaseOrderAtom);
  const [editMode, setEditMode] = useState(false);
  const setVendorError = useSetAtom(purchaseVendorErrorAtom);
  const { t } = useTranslation();
  const onSubmit = async (values, actions) => {
    setPurchaseOrder({
      ...purchaseOrder,
      vendor: {
        id: '',
        ...purchaseOrder?.vendor,
        name: values?.vendorName ?? '',
        email: values?.vendorEmail ?? '',
        address: values?.vendorAddress ?? '',
        phone: values?.vendorPhone ?? '',
      },
    });
    setEditMode(false);
  };

  const {
    values,
    errors,
    touched,
    isSubmitting,
    handleBlur,
    handleChange,
    handleSubmit,
    setFieldValue,
    setValues,
  } = useFormik({
    initialValues: {
      vendorName: purchaseOrder?.vendor?.name,
      vendorEmail: purchaseOrder?.vendor?.email,
      vendorPhone: purchaseOrder?.vendor?.phone,
      vendorAddress: purchaseOrder?.vendor?.address,
    },
    validationSchema: purchaseVendorSchema,
    onSubmit,
  });

  useEffect(() => {
    if (errors) {
      setVendorError(errors);
    }
  }, [errors]);

  return (
    <form onSubmit={handleSubmit} autoComplete='off'>
      <Grid
        container
        p={2}
        lg={8}
        sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme: any) => theme.palette.background.paper,
          width: 'auto',
          maxWidth: '600px !important',
        }}
        direction='column'
        m={2}
      >
        <Grid
          item
          lg={12}
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Body2 fontWeight={600} fontSize={16}>
            {t('Where do you want to send purchase order?')}
          </Body2>
          {!editMode && (
            <Button
              sx={{
                borderRadius: (theme) => theme.spacing(1.5),
                backgroundColor: (theme: any) => theme.palette.background.paper,
                border: (theme: any) =>
                  `1px solid ${theme.palette.grey[400]} !important`,
                color: 'black !important',
                p: 1,
                py: 1,
                pl: 2,
                pr: 2,
                fontSize: '16px !important',
              }}
              variant='outlined'
              size='small'
              startIcon={<EditSvg />}
              onClick={() => setEditMode(!editMode)}
            >
              {t('Edit')}
            </Button>
          )}
        </Grid>
        {editMode ? (
          <VendorInputForm
            touched={touched}
            errors={errors}
            values={values}
            setFieldValue={setFieldValue}
          />
        ) : (
          <VendorInfo purchaseOrder={purchaseOrder} />
        )}

        {editMode && (
          <Box
            sx={{
              justifyContent: 'end',
              display: 'flex',
              gap: 2,
              marginTop: 4,
            }}
          >
            <Button
              sx={{ width: '117px' }}
              autoFocus
              onClick={() => {
                setEditMode(false);
              }}
              variant='outlined'
              color='secondary'
            >
              {t('Cancel')}
            </Button>
            <Button
              sx={{ width: '117px' }}
              onClick={() => {
                setPurchaseOrder({
                  ...purchaseOrder,
                  vendor: {
                    id: '',
                    ...purchaseOrder?.vendor,
                    name: values?.vendorName ?? '',
                    email: values?.vendorEmail ?? '',
                    address: values?.vendorAddress ?? '',
                    phone: values?.vendorPhone ?? '',
                  },
                });
                setEditMode(false);
              }}
              autoFocus
              variant='contained'
              color='primary'
              type='submit'
            >
              {t('Save')}
            </Button>
          </Box>
        )}
      </Grid>
    </form>
  );
};

export default VendorSection;
