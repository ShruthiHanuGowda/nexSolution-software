import { useEffect, useState } from 'react';
import { styled } from '@mui/material';
import RadioGroup from '@mui/material/RadioGroup';
import { useGetBusinessDetails } from 'apis/Product/ProductApi';
import { useCreatePurchaseOrder } from 'apis/PurchaseOrder/PurchaseOrderApi';
import { useFormik } from 'formik';
import { useAtom, useAtomValue } from 'jotai';
import { purchaseRecipientSchema } from 'schemas';

import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { FormControlLabel, Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import AlertModal from '@flyksoft/modules/Components/Share/AlertModal';

import { purchaseOrderAtom } from '../NewPurchaseOrder';

import { NewAddressForm } from './partials/NewAddressForm/NewAddressForm';
import VendorSection, {
  purchaseVendorErrorAtom,
} from './partials/VendorSection';

export const PurchaseSendReady = () => {
  const [address, setAddress] = useState<string>('businessAddress');
  const [purchaseOrder, setPurchaseOrder] = useAtom(purchaseOrderAtom);
  const VendorError = useAtomValue(purchaseVendorErrorAtom);

  const [sendModal, setSendModal] = useState(false);

  function handleAddressChange(event: React.ChangeEvent<HTMLInputElement>) {
    setAddress((event.target as HTMLInputElement).value);
  }
  const createPurchaseOrder = useCreatePurchaseOrder();
  const { data: businessData } = useGetBusinessDetails();

  console.log('purchaseOrder', purchaseOrder);
  const onSubmit = async (values, actions) => {
    setPurchaseOrder({
      ...purchaseOrder,
      recipientAddress: {
        name: values?.recipientName,
        email: values?.recipientEmail,
        phone: values?.recipientPhone,
        address: values?.recipientAddress,
      },
    });
  };

  const handleNext = () => {
    if (
      (VendorError && Object.keys(VendorError).length > 0) ||
      (errors && Object.keys(errors).length > 0)
    ) {
      return;
    }
    createPurchaseOrder.mutate(purchaseOrder);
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
      recipientName: '',
      recipientEmail: '',
      recipientPhone: '',
      recipientAddress: '',
    },
    validationSchema: purchaseRecipientSchema,
    onSubmit,
  });

  const handleVendorError = () => {
    if (
      !purchaseOrder?.vendor?.name ||
      !purchaseOrder?.vendor?.email ||
      !purchaseOrder?.vendor?.phone ||
      !purchaseOrder?.vendor.address
    ) {
      return <ErrorTitle>Please Fill Vendor Form</ErrorTitle>;
    }
  };
  const handleRecipientError = () => {
    if (
      (errors && Object.keys(errors).length > 0) ||
      !purchaseOrder?.recipientAddress?.name ||
      !purchaseOrder?.recipientAddress?.email ||
      !purchaseOrder?.recipientAddress?.phone ||
      !purchaseOrder?.recipientAddress.address
    ) {
      return <ErrorTitle>Please Fill Form</ErrorTitle>;
    }
  };

  useEffect(() => {
    if (businessData) {
      setValues({
        recipientName: businessData.name,
        recipientEmail: businessData.email,
        recipientPhone: businessData.phone,
        recipientAddress: businessData.address,
      });
      setPurchaseOrder({
        ...purchaseOrder,
        recipientAddress: {
          name: businessData.name,
          email: businessData.email,
          phone: businessData.phone,
          address: businessData.address,
        },
      });
    }
  }, [businessData]);
  return (
    <>
      <Grid sx={{ display: 'flex', flexDirection: 'column' }}>
        <VendorSection />
        {handleVendorError()}
        {/* {VendorError && Object.keys(VendorError).length > 0 && (
          <ErrorTitle>Please Fill Vendor Form</ErrorTitle>
        )} */}
        <form onSubmit={handleSubmit} autoComplete='off'>
          <Grid
            container
            p={3}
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
            <Grid item lg={12}>
              <Body2 fontSize={16} fontWeight={600}>
                Where should the order ship to?
              </Body2>
            </Grid>
            <Grid item lg={12} mt={2}>
              <RadioGroup
                aria-labelledby='demo-controlled-radio-buttons-group'
                name='controlled-radio-buttons-group'
                value={address}
                onChange={handleAddressChange}
                sx={{
                  display: 'flex',
                  flexDirection: 'row',
                  width: '100%',
                  '.MuiFormControlLabel-root': {
                    marginRight: 1,
                    marginLeft: -0.5,
                  },
                }}
              >
                <FormControlLabel
                  value={'businessAddress'}
                  control={<Radio />}
                  label='Business Address'
                  onChange={handleAddressChange}
                />

                <FormControlLabel
                  value={'newAddress'}
                  control={<Radio />}
                  label='New Address'
                  onChange={handleAddressChange}
                />
              </RadioGroup>
            </Grid>
            {address !== 'newAddress' && (
              <>
                <Grid item lg={12} mt={3}>
                  <Body2
                    mb={1}
                    fontSize={16}
                    fontWeight={600}
                    sx={{ color: '#808080' }}
                  >
                    Name
                  </Body2>
                  <Body1 fontSize={15} fontWeight={500}>
                    {businessData?.name}
                  </Body1>
                </Grid>
                <Grid item lg={12} mt={3}>
                  <Body2
                    mb={1}
                    fontSize={16}
                    fontWeight={600}
                    sx={{ color: '#808080' }}
                  >
                    Address
                  </Body2>
                  <Body1 fontSize={15} fontWeight={500}>
                    {businessData?.address}
                  </Body1>
                </Grid>
                <Grid item lg={12} mt={3}>
                  <Body2
                    mb={1}
                    fontSize={16}
                    fontWeight={600}
                    sx={{ color: '#808080' }}
                  >
                    Email
                  </Body2>
                  <Body1 fontSize={15} fontWeight={500}>
                    {businessData?.email}
                  </Body1>
                </Grid>
                <Grid item lg={12} mt={3}>
                  <Body2
                    mb={1}
                    fontSize={16}
                    fontWeight={600}
                    sx={{ color: '#808080' }}
                  >
                    Phone Number
                  </Body2>
                  <Body1 fontSize={15} fontWeight={500}>
                    {businessData?.phone}
                  </Body1>
                </Grid>
              </>
            )}
            {address === 'newAddress' && (
              <NewAddressForm
                touched={touched}
                errors={errors}
                values={values}
                setFieldValue={setFieldValue}
              />
            )}
            {address === 'newAddress' && (
              <Grid
                container
                lg={8}
                sx={{
                  width: 'auto',
                  maxWidth: '600px !important',
                  justifyContent: 'end',
                }}
                direction='row'
                mt={2}
                mb={2}
                ml={2}
              >
                {/* <Button
                  variant='outlined'
                  sx={{ px: 4, mr: '1rem !important' }}
                >
                  Cancel
                </Button> */}
                <Button
                  sx={{ borderRadius: '10px !important', px: 5 }}
                  variant='contained'
                  type='submit'
                >
                  Save
                </Button>
              </Grid>
            )}
          </Grid>
        </form>
      </Grid>
      {handleRecipientError()}

      <Grid
        container
        lg={8}
        sx={{
          width: 'auto',
          maxWidth: '600px !important',
          justifyContent: 'end',
        }}
        direction='row'
        mt={2}
        mb={2}
        ml={2}
      >
        <Button variant='outlined' sx={{ px: 4, mr: '1rem !important' }}>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 5 }}
          variant='contained'
          // type='submit'
          onClick={() => {
            setSendModal(true);
          }}
          disabled={
            (VendorError && Object.keys(VendorError).length > 0) ||
            (errors && Object.keys(errors).length > 0)
          }
        >
          Next
        </Button>
      </Grid>
      <AlertModal
        body='You are about to create a new Purchase Order. Please review all the details carefully. Do you wish to proceed?'
        title={` Confirm Purchase Order Creation`}
        isOpen={sendModal}
        onClose={() => setSendModal(false)}
        onCancel={() => setSendModal(false)}
        onSubmit={() => handleNext()}
        cancelText='Cancel'
        submitText='Confirm'
      />
    </>
  );
};

const ErrorTitle = styled('p')({
  color: 'red',
  marginTop: '6px',
  marginLeft: '15px',
});
