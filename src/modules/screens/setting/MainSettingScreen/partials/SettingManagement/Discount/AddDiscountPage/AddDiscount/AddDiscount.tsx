import { Skeleton } from '@mui/material';
import { useTheme } from '@mui/system';
import { useGetDiscountDetails } from 'apis/settings/Discount/discount';
import { useFormik } from 'formik';
import { atom, useAtom } from 'jotai';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router';
import { discountSchema } from 'schemas';

import { Body2, Button, InputText } from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import ErrorTitle from '@flyksoft/modules/Components/ErrorTitle/ErrorTitle';
import StyledDatePicker from '@flyksoft/modules/Components/StyledDatePicker/StyledDatePicker';
import { SwitchWithSubtitle } from '@flyksoft/modules/Components/SwitchWithSubtitle/SwitchWithSubtitle';
import { ROUTES } from '@flyksoft/routes/router';
import dayjs from 'dayjs';


export const discountAtom = atom({
  name: '',
  description: '',
  startDate: '',
  startTime: null,
  expires: {
    isActive: false,
    date: null,
    time: null,
  },
  promotionalCode: {
    isActive: false,
    code: null,
  },
  totalNumberOfUse: {
    isActive: false,
    count: 0,
  },
  minimumPurchaseAmount: {
    isActive: false,
    amount: 0,
  },
  services: [
    {
      discount: 0,
      visit: 0,
      services: [],
    },
  ],
  products: [
    {
      discount: 0,
      visit: 0,
      products: [],
    },
  ],
  edit: false,
});

export const AddDiscount = ({ edit }) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const navigate = useNavigate();
  const [discountInfo, setDiscountInfo] = useAtom(discountAtom);
  const [startDateHour, setStartDateHour] = useState(0);
  const [startDateMinute, setStartDateMinute] = useState(0);
  const [startDateSesh, setStartDateSesh] = useState('AM');
  const [expDateHour, setExpDateHour] = useState(0);
  const [expDateMinute, setExpDateMinute] = useState(0);
  const [expDateSesh, setExpDateSesh] = useState('AM');
  const { id } = useParams();
  const { data: discountDetail, isLoading: getDetailIsLoading } =
    useGetDiscountDetails(id);

  useEffect(() => {
    if (startDateHour && startDateMinute && startDateSesh) {
      const time =
        String(parseInt(startDateHour, 10)).padStart(2, '0') +
        ':' +
        String(parseInt(startDateMinute, 10)).padStart(2, '0') +
        ' ' +
        startDateSesh;
      setFieldValue('startTime', moment(time, 'hh:mm A').format('HH:mm:ss'));
    }
  }, [startDateHour, startDateMinute, startDateSesh]);

  useEffect(() => {
    if (expDateHour && startDateMinute && expDateSesh) {
      const time =
        String(parseInt(expDateHour, 10)).padStart(2, '0') +
        ':' +
        String(parseInt(expDateMinute, 10)).padStart(2, '0') +
        ' ' +
        expDateSesh;
      setFieldValue('expires', {
        isActive: values.expires.isActive,
        date: values.expires.date,
        time: moment(time, 'hh:mm A').format('HH:mm:ss'),
      });
    }
  }, [expDateHour, expDateMinute, expDateSesh]);

  const onSubmit = (values, actions) => {
    console.log('hello', values)
    setDiscountInfo({ ...values, edit: !!edit });
    navigate(ROUTES.SETTING_DISCOUNT_ADD_TABLE.main.href);
  };

  useEffect(() => {
    if (!edit) {
      resetForm();
    }
  }, [edit]);

  useEffect(() => {
    if (discountDetail && edit) {
      const startTime = moment(discountDetail?.startTime, 'HH:mm:ss').format(
        'hh:mm A'
      );
      const startTimeSplited = startTime.split(' ');
      const timeSplited = startTimeSplited[0].split(':');
      // console.log('startTimeSplited[1].trim(): ', startTimeSplited[1].trim())
      setStartDateSesh(startTimeSplited[1].trim());

      setStartDateHour(parseInt(timeSplited[0]));
      setStartDateMinute(parseInt(timeSplited[1]));

      const expireTime = moment(
        discountDetail?.expires?.time,
        'HH:mm:ss'
      ).format('hh:mm A');
      const expireTimeSplited = expireTime.split(' ');
      const expSplited = expireTimeSplited[0].split(':');

      setExpDateSesh(expireTimeSplited[1].trim());
      setExpDateHour(parseInt(expSplited[0]));
      setExpDateMinute(parseInt(expSplited[1]));
      setValues(discountDetail);
    }
  }, [edit, discountDetail]);

  // console.log('startDateSesh: ', startDateSesh)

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
      expires: {
        isActive: false,
        date: null,
        time: null,
      },
      promotionalCode: {
        isActive: false,
        code: null,
      },
      totalNumberOfUse: {
        isActive: false,
        count: 0,
      },
      minimumPurchaseAmount: {
        isActive: false,
        amount: 0,
      },
      services: [],
      products: [],
    },
    validationSchema: discountSchema,
    onSubmit,
  });


  useEffect(() => {
    console.log({ values })
  }, [values])
  return (
    <form onSubmit={handleSubmit} autoComplete='off'>
      <Grid
        container
        p={2}
        lg={9}
        sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme: any) => theme.palette.background.paper,
          width: '800px',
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
            {edit ? t('Edit Discount') : t('New Discount')}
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
            {t('Discount Name')}
          </Body2>
          {getDetailIsLoading && edit ? (
            <Skeleton />
          ) : (
            <InputText
              size='small'
              placeholder={t('Enter discount name')}
              value={values.name}
              id='name'
              onChange={handleChange}
              onBlur={handleBlur}
            />
          )}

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
            {t('Description')}
          </Body2>
          {getDetailIsLoading && edit ? (
            <Skeleton />
          ) : (
            <InputText
              size='small'
              placeholder={t('Enter the description')}
              value={values.description}
              id='description'
              onChange={handleChange}
              onBlur={handleBlur}
            />
          )}

          {errors.description && touched.description && (
            <ErrorTitle>{errors.description}</ErrorTitle>
          )}
        </Grid>
        {getDetailIsLoading && edit ? (
          <Skeleton />
        ) : (
          <>
            <Grid
              mt={2}
              container
              justifyContent={'space-between'}
              direction={'row'}
            >
              <Grid item>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 500,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  {t('Start Date')}
                </Body2>


                <StyledDatePicker
                  sx={{
                    // width: 'auto',

                  }}
                  // disabled={viewMode}
                  name={'startDate'}
                  value={dayjs(values.startDate)}
                  format="YYYY-MM-DD"
                  // value={editItemID ? backbarDataEdit && backbarDataEdit.date : ''}
                  // defa ultValue={dayjs().add(1, 'day')}
                  // defaultValue={editItemID ? backbarDataEdit && backbarDataEdit.date : ''}
                  onChange={(e: any) => {

                    if (e && dayjs(e).isValid()) {
                      // alert(e)
                      setFieldValue(
                        'startDate',
                        String(dayjs(e).format('YYYY-MM-DD'))
                      );
                    }
                  }}
                  id='startDate'
                  onBlur={handleBlur}
                // renderInput={(params) => <TextField defaultValue={dayjs(date)} {...params} />}
                />
                {/* <StyledDatePicker
                  value={'30-05-2024'}
                  defaultValue={'30-05-2024'}
                  
                  id='startDate'
                  sx={{
                    '& .MuiButtonBase-root': {
                      border: 'none',
                      boxShadow: 'none',
                    },
                  }}
                  format='YYYY-MM-DD'
                  onChange={(e) => {
                    if (e && dayjs(e).isValid()) {
                      setFieldValue(
                        'startDate',
                        dayjs(e).format('YYYY-MM-DD')
                      );
                    }
                  }}
                  onBlur={handleBlur}
                /> */}
                {errors.startDate && touched.startDate && (
                  <ErrorTitle>{errors.startDate}</ErrorTitle>
                )}
              </Grid>
              {/* <Grid item lg={3.5}>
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
                    sx={{ width: 'auto' }}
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
                    sx={{ width: 'auto' }}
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
                    set142(value);
                  }}
                  fullWidth
                  value={startDateSesh}
                  defaultValue={startDateSesh}
                >
                  {[
                    { value: 'AM', lable: 'AM' },
                    { value: 'PM', lable: 'PM' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>
              </Grid>*/}
            </Grid>
            <Grid item mt={4}>
              <SwitchWithSubtitle
                checked={values.expires.isActive}
                onChange={() =>
                  setFieldValue('expires', {
                    isActive: !values.expires.isActive,
                    date: values.expires.date,
                    time: values.expires.time,
                  })
                }
                label={t('Discount has an expiry date')}
                subtitle={t('Give this discount an end date and time')}
              />
              {values.expires.isActive && (
                <Grid
                  mt={2}
                  container
                  justifyContent={'flex-start'}
                  direction={'row'}
                  ml={8}
                  width={'auto'}
                >
                  <Grid ml={1} item>
                    <Body2
                      sx={{
                        color: (theme: any) => theme.palette.text.primary,
                        fontWeight: 500,
                        fontSize: 13,
                      }}
                      mb={1}
                    >
                      {t('End Date')}
                    </Body2>
                    <StyledDatePicker
                      sx={{
                        // width: 'auto',

                      }}
                      // disabled={viewMode}
                      name={'startDate'}
                      value={dayjs(values.expires.date)}
                      format='YYYY-MM-DD'
                      // value={editItemID ? backbarDataEdit && backbarDataEdit.date : ''}
                      // defa ultValue={dayjs().add(1, 'day')}
                      // defaultValue={editItemID ? backbarDataEdit && backbarDataEdit.date : ''}
                      onChange={(e: any) => {

                        if (e && dayjs(e).isValid()) {
                          setFieldValue('expires', {
                            isActive: values.expires.isActive,
                            date: dayjs(e).format('YYYY-MM-DD'),
                            time: values.expires.time,
                          });
                        }
                      }}
                      id='endExptDate'
                      onBlur={handleBlur}
                    // renderInput={(params) => <TextField defaultValue={dayjs(date)} {...params} />}
                    />
                    {/* <StyledDatePicker
                      value={dayjs(values.expires.date).format('DD-MM-YYYY')}
                      sx={{
                        '& .MuiButtonBase-root': {
                          border: 'none',
                          boxShadow: 'none',
                        },
                      }}
                      id='endExptDate'
                      format='YYYY-MM-DD'
                      onChange={(date) => {
                        if (date && dayjs(date).isValid()) {
                          setFieldValue('expires', {
                            isActive: values.expires.isActive,
                            date: dayjs(date).format('DD-MM-YYYY'),
                            time: values.expires.time,
                          });
                        }
                      }}
                      onBlur={handleBlur}
                    />
                    {errors.startDate && touched.startDate && (
                      <ErrorTitle>{errors.startDate}</ErrorTitle>
                    )} */}
                  </Grid>
                  {/* <Grid ml={1} item lg={3.5}>
                    <Body2
                      sx={{
                        color: (theme: any) => theme.palette.text.primary,
                        fontWeight: 500,
                      }}
                      mb={1}
                    >
                      End Time
                    </Body2>
                    <Box
                      sx={{
                        display: 'flex',
                        flexDirection: 'row',
                        alignItems: 'center',
                      }}
                    >
                      <InputText
                        sx={{ width: 'auto' }}
                        onChange={(e) =>
                          setExpDateHour(parseInt(e.target.value))
                        }
                        size='small'
                        placeholder='08'
                        value={expDateHour}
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
                        sx={{ width: 'auto' }}
                        onChange={(e) =>
                          setExpDateMinute(parseInt(e.target.value))
                        }
                        size='small'
                        placeholder='00'
                        value={expDateMinute}
                        type='number'
                      />
                    </Box>
                    {errors.startTime && touched.startTime && (
                      <ErrorTitle>{errors.startTime}</ErrorTitle>
                    )}
                  </Grid>
                  <Grid item ml={1} lg={3}>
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
                        setExpDateSesh(value);
                      }}
                      value={expDateSesh}
                      fullWidth
                    >
                      {[
                        { value: 'AM', lable: 'AM' },
                        { value: 'PM', lable: 'PM' },
                      ].map((i) => (
                        <MenuItem value={i.value}>{i.lable}</MenuItem>
                      ))}
                    </Select>
                  </Grid> */}
                </Grid>
              )}
            </Grid>
            <Grid item mt={2}>
              <SwitchWithSubtitle
                checked={values.promotionalCode.isActive}
                onChange={() =>
                  setFieldValue('promotionalCode', {
                    isActive: !values.promotionalCode.isActive,
                    code: values.promotionalCode.code,
                  })
                }
                label={t('Create Promotional Code for Online Shopping Cart')}
                subtitle={t(
                  'Make this discount available in your online store'
                )}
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
                    {t('Promo Code')}
                  </Body2>
                  <InputText
                    onChange={(e) =>
                      setFieldValue('promotionalCode', {
                        isActive: values.promotionalCode.isActive,
                        code: e.target.value,
                      })
                    }
                    size='small'
                    value={values.promotionalCode.code}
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
                    count: values.totalNumberOfUse.count,
                  })
                }
                label={t('Limit Total No. of Uses')}
                subtitle={t(
                  'See the total amount of times this discount can be used.'
                )}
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
                    {t('Total no. of Uses')}
                  </Body2>
                  <InputText
                    onChange={(e) =>
                      setFieldValue('totalNumberOfUse', {
                        isActive: values.totalNumberOfUse.isActive,
                        count: parseInt(e.target.value),
                      })
                    }
                    type='number'
                    size='small'
                    value={values.totalNumberOfUse.count}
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
                    amount: values.minimumPurchaseAmount.amount,
                  })
                }
                label={t('Minimum Purchase Amount')}
                subtitle={t(
                  'Set the minimum purchase amount a customer must spend to qualify for this discount.'
                )}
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
                    {t('Total no. of Uses')}
                  </Body2>
                  <InputText
                    onChange={(e) =>
                      setFieldValue('minimumPurchaseAmount', {
                        isActive: values.minimumPurchaseAmount.isActive,
                        amount: parseInt(e.target.value),
                      })
                    }
                    value={values.minimumPurchaseAmount.amount}
                    type='number'
                    size='small'
                  />
                </Grid>
              )}
            </Grid>
          </>
        )}
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
          <Button variant='outlined' onClick={() => navigate(-1)}>
            {t('Cancel')}
          </Button>
          <Button
            sx={{ borderRadius: '5px !important', px: 4 }}
            variant='contained'
            type='submit'
            disabled={getDetailIsLoading && edit}
          >
            {t('Next')}
          </Button>
        </Box>
      </Grid>
    </form>
  );
};
