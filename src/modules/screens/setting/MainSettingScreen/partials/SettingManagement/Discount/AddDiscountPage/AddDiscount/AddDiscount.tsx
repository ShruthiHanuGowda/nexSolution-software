import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useTheme } from '@mui/system';
import { useAddDiscount } from 'apis/settings/Discount/discount';
import dayjs from 'dayjs';
import { useFormik } from 'formik';
import { atom, useAtom } from 'jotai';
import { discountSchema } from 'schemas';

import {
  Body2,
  Button,
  InputText,
  MenuItem,
  Select,
} from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import ErrorTitle from '@flyksoft/modules/Components/ErrorTitle/ErrorTitle';
import StyledDatePicker from '@flyksoft/modules/Components/StyledDatePicker/StyledDatePicker';
import { SwitchWithSubtitle } from '@flyksoft/modules/Components/SwitchWithSubtitle/SwitchWithSubtitle';
import { ROUTES } from '@flyksoft/routes/router';

export const discountAtom = atom({});

export const AddDiscount = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [discountInfo, setDiscountInfo] = useAtom(discountAtom);
  const [startDateHour, setStartDateHour] = useState('');
  const [startDateMinute, setStartDateMinute] = useState('');
  const [startDateSesh, setStartDateSesh] = useState('AM');

  useEffect(() => {
    if (startDateHour && startDateMinute && startDateSesh) {
      setFieldValue(
        'startTime',
        startDateHour + ':' + startDateMinute + startDateSesh
      );
    }
  }, [startDateHour, startDateMinute, startDateSesh]);

  const {
    addDiscount,
    isLoading: addDiscountLoading,
    isSuccess: addDiscountSuccess,
  } = useAddDiscount();

  const onSubmit = (values, actions) => {
    setDiscountInfo(values);
    navigate(ROUTES.SETTING_DISCOUNT_ADD_TABLE.main.href);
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
    resetForm,
  } = useFormik({
    initialValues: {
      name: '',
      description: '',
      startDate: '',
      startTime: '',
      expires: {
        isActive: false,
        date: '',
        time: '',
      },
      promotionalCode: {
        isActive: false,
        code: '',
      },
      totalNumberOfUse: {
        isActive: false,
        count: 0,
      },
      minimumPurchaseAmount: {
        isActive: false,
        amount: 0,
      },
      items: [
        {
          discount: 0,
          visit: 0,
          services: [],
          products: [],
        },
      ],
    },
    validationSchema: discountSchema,
    onSubmit,
  });
  console.log('errors: ', errors);
  console.log('values: ', values);
  useEffect(() => {
    if (addDiscountSuccess) {
      resetForm();
    }
  }, [addDiscountSuccess]);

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
          width: '700px',
          [theme.breakpoints.down('sm')]: {
            width: 'auto',
          },
        }}
        direction='column'
        mt={4}
        mb={20}
        ml={3}
      >
        <Grid item justifyContent='space-between' alignItems='center'>
          <Body2 mb={3} fontWeight={600} fontSize={20}>
            New Discount
          </Body2>
        </Grid>
        <Grid item>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
            }}
            fontWeight={500}
            fontSize={13}
            mb={1}
          >
            Discount Name
          </Body2>
          <InputText
            size='small'
            placeholder='Enter discount name'
            value={values.name}
            id='name'
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.name && touched.name && (
            <ErrorTitle>{errors.name}</ErrorTitle>
          )}
        </Grid>
        <Grid item mt={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
            }}
            fontWeight={500}
            fontSize={13}
            mb={1}
          >
            Description
          </Body2>
          <InputText
            size='small'
            placeholder='Enter the description'
            value={values.description}
            id='description'
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {errors.description && touched.description && (
            <ErrorTitle>{errors.description}</ErrorTitle>
          )}
        </Grid>
        <Grid
          mt={2}
          container
          justifyContent={'space-between'}
          direction={'row'}
        >
          <Grid item lg={5.5}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 500,
                fontSize: 13,
              }}
              mb={1}
            >
              Start Date
            </Body2>
            <StyledDatePicker
              value={dayjs(values.startDate)}
              id='startDate'
              onChange={(date) => {
                if (date && dayjs(date).isValid()) {
                  setFieldValue('startDate', dayjs(date).format('YYYY-MM-DD'));
                }
              }}
              onBlur={handleBlur}
            />
            {errors.startDate && touched.startDate && (
              <ErrorTitle>{errors.startDate}</ErrorTitle>
            )}
          </Grid>
          <Grid item lg={3}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 500,
              }}
              mb={1}
            >
              StartTime
            </Body2>
            <Box
              sx={{
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center',
              }}
            >
              <InputText
                sx={{ width: '4rem' }}
                onChange={(e) => setStartDateHour(e.target.value)}
                size='small'
                placeholder='08'
                value={startDateHour}
                type='number'
              />
              <Body2
                fontSize={24}
                fontWeight={600}
                sx={{ padding: '0rem .5rem', margin: '0rem .5erm' }}
              >
                {' '}
                :{' '}
              </Body2>
              <InputText
                sx={{ width: '4rem' }}
                onChange={(e) => setStartDateMinute(e.target.value)}
                size='small'
                placeholder='00'
                value={startDateMinute}
                type='number'
              />
            </Box>
            {errors.startTime && touched.startTime && (
              <ErrorTitle>{errors.startTime}</ErrorTitle>
            )}
          </Grid>
          <Grid item lg={3}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              &nbsp;
            </Body2>
            <Select
              onChange={(value) => {
                setStartDateSesh(value);
              }}
              defaultValue='AM'
              fullWidth
            >
              {[
                { value: 'AM', lable: 'AM' },
                { value: 'PM', lable: 'PM' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
        </Grid>
        <Grid item mt={4}>
          <SwitchWithSubtitle
            checked={values.expires.isActive}
            onChange={() =>
              setFieldValue('expires', {
                isActive: !values.expires.isActive,
                date: '',
                time: '',
              })
            }
            label='Discount has an expiry date'
            subtitle='Give this discount an end date and time'
          />
          {values.expires.isActive && (
            <Grid mt={2} container justifyContent={'end'} direction={'row'}>
              <Grid mr={0.5} item lg={4.5}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Start Date
                </Body2>
                <InputText
                  onChange={(e) =>
                    setFieldValue('expires', {
                      isActive: values.expires.isActive,
                      date: e.target.value,
                      time: '',
                    })
                  }
                  size='small'
                  placeholder='2/13/2024'
                />
              </Grid>
              <Grid item mr={0.5} lg={3}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  StartTime
                </Body2>
                <InputText
                  onChange={(e) => console.log(e.target.value)}
                  size='small'
                  placeholder='08:00'
                />
              </Grid>
              <Grid item lg={3}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  &nbsp;
                </Body2>
                <Select
                  onChange={(value) => {
                    console.log(value);
                  }}
                  defaultValue='AM'
                  fullWidth
                >
                  {[
                    { value: 'AM', lable: 'AM' },
                    { value: 'PM', lable: 'PM' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
              </Grid>
            </Grid>
          )}
        </Grid>
        <Grid item mt={2}>
          <SwitchWithSubtitle
            checked={values.promotionalCode.isActive}
            onChange={() =>
              setFieldValue('promotionalCode', {
                isActive: !values.promotionalCode.isActive,
                date: '',
              })
            }
            label='Create Promotional Code for Online Shopping Cart'
            subtitle='Make this discount available in your online store'
          />
          {values.promotionalCode.isActive && (
            <Grid ml={8} mt={2} item lg={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={1}
              >
                Promo Code
              </Body2>
              <InputText
                onChange={(e) =>
                  setFieldValue('promotionalCode', {
                    isActive: !values.promotionalCode.isActive,
                    date: e.target.value,
                  })
                }
                size='small'
                placeholder=''
              />
            </Grid>
          )}
        </Grid>
        <Grid item mt={2}>
          <SwitchWithSubtitle
            checked={values.totalNumberOfUse.isActive}
            onChange={(e) =>
              setFieldValue('totalNumberOfUse', {
                isActive: !values.totalNumberOfUse.isActive,
                date: e.target.value,
              })
            }
            label='Limit Total No. of Uses'
            subtitle='See the total amount of times this discount can be used.'
          />
          {values.totalNumberOfUse.isActive && (
            <Grid ml={8} mt={2} item lg={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={1}
              >
                Total no. of Uses
              </Body2>
              <InputText
                onChange={(e) =>
                  setFieldValue('totalNumberOfUse', {
                    isActive: !values.totalNumberOfUse.isActive,
                    date: e.target.value,
                  })
                }
                size='small'
                placeholder=''
              />
            </Grid>
          )}
        </Grid>
        <Grid item mt={2}>
          <SwitchWithSubtitle
            checked={values.minimumPurchaseAmount.isActive}
            onChange={() =>
              setFieldValue('minimumPurchaseAmount', {
                isActive: !values.minimumPurchaseAmount.isActive,
                date: '',
              })
            }
            label='Minimum Purchase Amount'
            subtitle='Set the minimum purchase amount a customer must spen to qualify for this discount.'
          />
          {values.minimumPurchaseAmount.isActive && (
            <Grid ml={8} mt={2} item lg={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={1}
              >
                Total no. of Uses
              </Body2>
              <InputText
                onChange={(e) => console.log(e.target.value)}
                size='small'
                placeholder=''
              />
            </Grid>
          )}
        </Grid>
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
          <Button variant='outlined' onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button
            sx={{ borderRadius: '10px !important', px: 4 }}
            variant='contained'
            type='submit'
          >
            Next
          </Button>
        </Box>
      </Grid>
    </form>
  );
};
