import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router';
import { Skeleton } from '@mui/material';
import { useTheme } from '@mui/system';
import { useUploadImages } from 'apis/File/fileApi';
import { useGetBranches } from 'apis/settings/Business/branch';
import { useGetDailyDealDetails } from 'apis/settings/Discount/dailydeals';
import dayjs from 'dayjs';
import { useFormik } from 'formik';
import { atom, useAtom } from 'jotai';
import moment from 'moment';
import { dailyDealsSchema } from 'schemas';

import {
  Body2,
  Button,
  InputText,
  MenuItem,
  Select,
  Typography,
} from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { UploadFile } from '@flyksoft/icons/svg/common/UploadFile';
import ErrorTitle from '@flyksoft/modules/Components/ErrorTitle/ErrorTitle';
import { ImageFile } from '@flyksoft/modules/Components/ImageFile';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import StyledDatePicker from '@flyksoft/modules/Components/StyledDatePicker/StyledDatePicker';
import { SwitchWithSubtitle } from '@flyksoft/modules/Components/SwitchWithSubtitle/SwitchWithSubtitle';
import { ROUTES } from '@flyksoft/routes/router';

export const dailyDealAtom = atom({
  branch: '',
  name: '',
  description: '',
  startDate: '',
  startTime: '',
  expires: {
    isActive: false,
    date: '',
    time: '',
  },
  limitPerCustomer: {
    isActive: false,
    count: 0,
  },
  totalNumberOfUse: {
    isActive: false,
    count: 0,
  },
  newCustomerOnly: false,
  image: '',
  services: [],
  products: [],
  edit: false,
});

export const AddDailyDeal = ({ edit }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [images, setImages] = useState<{ file: File; url: string }[]>([]);
  const [dailyDealInfo, setDailyDealInfo] = useAtom(dailyDealAtom);
  const [startDateHour, setStartDateHour] = useState(0);
  const [startDateMinute, setStartDateMinute] = useState(0);
  const [startDateSesh, setStartDateSesh] = useState('AM');
  const [expDateHour, setExpDateHour] = useState(0);
  const [expDateMinute, setExpDateMinute] = useState(0);
  const [expDateSesh, setExpDateSesh] = useState('AM');
  const { branches } = useGetBranches();
  const { id } = useParams();
  const hiddenFileInput = useRef(null);
  const { data: dailyDealDetail, isLoading: getDailyDealsIsLoading } =
    useGetDailyDealDetails(id);

  const onSubmit = (values, actions) => {
    setDailyDealInfo({ ...values, edit: !!edit });
    navigate(ROUTES.SETTING_DAILY_DEALS_ADD_TABLE.main.href);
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
      image: '',
      branch: '',
      expires: {
        isActive: false,
        date: '',
        time: '',
      },
      totalNumberOfUse: {
        isActive: false,
        count: 0,
      },
      limitPerCustomer: {
        isActive: false,
        count: 0,
      },
      newCustomerOnly: false,
      services: [],
      products: [],
    },
    validationSchema: dailyDealsSchema,
    onSubmit,
  });
  // const { data: discountDetail, isLoading: getDetailIsLoading } =
  //   useGetDiscountDetails(id);
  const uploadImages = useUploadImages();
  const handleClick = (event) => {
    hiddenFileInput.current.click();
  };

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

  useEffect(() => {
    if (!edit) {
      resetForm();
    }
  }, [edit]);
  console.log('values: ', values);
  console.log('values.branch: ', values.branch);
  useEffect(() => {
    if (dailyDealDetail && edit) {
      const startTime = moment(dailyDealDetail?.startTime, 'HH:mm:ss').format(
        'hh:mm A'
      );
      const startTimeSplited = startTime.split(' ');
      const timeSplited = startTimeSplited[0].split(':');

      setStartDateSesh(startTimeSplited[1].trim());

      setStartDateHour(parseInt(timeSplited[0]));
      setStartDateMinute(parseInt(timeSplited[1]));

      const expireTime = moment(
        dailyDealDetail?.expires?.time,
        'HH:mm:ss'
      ).format('hh:mm A');
      const expireTimeSplited = expireTime.split(' ');
      const expSplited = expireTimeSplited[0].split(':');

      setExpDateSesh(expireTimeSplited[1].trim());
      setExpDateHour(parseInt(expSplited[0]));
      setExpDateMinute(parseInt(expSplited[1]));
      console.log('dailyDealDetail?.branch?.id: ', dailyDealDetail?.branch?.id);
      setImages([{ file: null, url: dailyDealDetail.image }]);
      setValues({ ...dailyDealDetail, branch: dailyDealDetail?.branch?.id });
    }
  }, [edit, dailyDealDetail]);

  useEffect(() => {
    if (edit && dailyDealDetail) {
      setFieldValue('branch', dailyDealDetail?.branch?.id);
    }
  }, [edit, dailyDealDetail]);

  useEffect(() => {
    // if (isEditMode) {
    //   if (uploadImages?.data?.results.length > 0) {
    //     setEditImages([
    //       // ...images,
    //       ...editImages,
    //       ...(Array.isArray(uploadImages?.data?.results)
    //         ? uploadImages?.data?.results
    //         : []),
    //     ]);
    //   }
    // } else {
    if (uploadImages?.data?.results.length) {
      const fileImages = uploadImages?.data?.results?.map(
        (image) => image.file
      );
      setFieldValue('image', fileImages[0]);
    }
    // }
  }, [uploadImages?.data, setFieldValue, images]);

  function onImageChange(e: any) {
    // if (isEditMode) {
    //   const newImages = [...e.target.files].map((file) => ({
    //     file,
    //     url: URL.createObjectURL(file),
    //   }));
    //   uploadImages.mutate([...newImages.map((image) => image.file)]);
    // } else {
    const newImages = [...e.target.files].map((file) => ({
      file,
      url: URL.createObjectURL(file),
    }));
    setImages([...images, ...newImages]);
    uploadImages.mutate([
      ...images.map((image) => image.file),
      ...newImages.map((image) => image.file),
    ]);
    // }
  }

  const handlePictureDelete = (url: string) => {
    if (edit && images?.length > 0) {
      const newEditImages = images.filter((image) => image.url !== url);
      setEditImages(newEditImages);
      setFieldValue(
        'images',
        editImages?.map((image) => image.file)
      );
    } else {
      const newImages = images.filter((image) => image.url !== url);
      setImages(newImages);
      setFieldValue(
        'images',
        images?.map((image) => image.file)
      );
    }
  };
  console.log('errors: ', errors);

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
            {edit ? 'Edit Daily Deal' : ' New Daily Deal'}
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
            Daily Deal Name
          </Body2>
          {getDailyDealsIsLoading ? (
            <Skeleton />
          ) : (
            <InputText
              size='small'
              placeholder='Enter discount name'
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
            Description
          </Body2>
          {getDailyDealsIsLoading ? (
            <Skeleton />
          ) : (
            <InputText
              size='small'
              placeholder='Enter the description'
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
        {getDailyDealsIsLoading ? (
          <Skeleton />
        ) : (
          <>
            <Grid
              mt={2}
              container
              justifyContent={'space-between'}
              direction={'row'}
            >
              <Grid item lg={5}>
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
                      setFieldValue(
                        'startDate',
                        dayjs(date).format('YYYY-MM-DD')
                      );
                    }
                  }}
                  onBlur={handleBlur}
                />
                {errors.startDate && touched.startDate && (
                  <ErrorTitle>{errors.startDate}</ErrorTitle>
                )}
              </Grid>
              <Grid item lg={3.5}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 500,
                  }}
                  mb={1}
                >
                  Start Time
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
                    setStartDateSesh(value);
                  }}
                  fullWidth
                  value={startDateSesh}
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
            <Grid item mt={2} lg={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 500,
                }}
                mb={1}
              >
                Branch
              </Body2>
              <Select
                fullWidth
                id='branch'
                name='branch'
                onBlur={handleBlur}
                value={
                  branches?.find((brnch) => {
                    console.log('brnch: ', brnch);
                    console.log('values.branch: ', values.branch);
                    return brnch.id === values.branch;
                  })?.name || 'Select a branch'
                }
                onChange={(e) => {
                  const selectedBranchName = e;
                  const selectedBranch = branches?.find(
                    (branch) => branch.name === selectedBranchName
                  );
                  setFieldValue('branch', selectedBranch?.id);
                }}
              >
                {branches?.map((brnch: { name: string; id: string }) => (
                  <MenuItem id={brnch.id} value={brnch.name}>
                    {brnch.name}
                  </MenuItem>
                ))}
              </Select>
              {errors.branch && touched.branch && (
                <ErrorTitle>{errors.branch}</ErrorTitle>
              )}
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
                label='Discount has an expiry date'
                subtitle='Give this discount an end date and time'
              />
              {values.expires.isActive && (
                <Grid
                  mt={2}
                  container
                  justifyContent={'flex-start'}
                  direction={'row'}
                  ml={8}
                >
                  <Grid ml={1} item lg={3.5}>
                    <Body2
                      sx={{
                        color: (theme: any) => theme.palette.text.primary,
                        fontWeight: 500,
                        fontSize: 13,
                      }}
                      mb={1}
                    >
                      End Date
                    </Body2>
                    <StyledDatePicker
                      value={dayjs(values.expires.date)}
                      id='endExptDate'
                      onChange={(date) => {
                        if (date && dayjs(date).isValid()) {
                          setFieldValue('expires', {
                            isActive: values.expires.isActive,
                            date: dayjs(date).format('YYYY-MM-DD'),
                            time: values.expires.time,
                          });
                        }
                      }}
                      onBlur={handleBlur}
                    />
                    {errors.startDate && touched.startDate && (
                      <ErrorTitle>{errors.startDate}</ErrorTitle>
                    )}
                  </Grid>
                  <Grid ml={1} item lg={3.5}>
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
                  </Grid>
                </Grid>
              )}
            </Grid>
            <Grid item mt={2}>
              <SwitchWithSubtitle
                checked={values.totalNumberOfUse.isActive}
                onChange={() =>
                  setFieldValue('totalNumberOfUse', {
                    isActive: !values.totalNumberOfUse.isActive,
                    count: values.totalNumberOfUse.count,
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
                    Total no. of Uses*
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
                checked={values.limitPerCustomer.isActive}
                onChange={(e) =>
                  setFieldValue('limitPerCustomer', {
                    isActive: !values.limitPerCustomer.isActive,
                    count: values.limitPerCustomer.count,
                  })
                }
                label='Limit to One Use Per Customer'
                subtitle='Each customer will only be allowed to use this discount once.'
              />
              {values.limitPerCustomer.isActive && (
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
                      setFieldValue('limitPerCustomer', {
                        isActive: values.limitPerCustomer.isActive,
                        count: parseInt(e.target.value),
                      })
                    }
                    type='number'
                    size='small'
                    value={values.limitPerCustomer.count}
                  />
                </Grid>
              )}
            </Grid>
            <Grid item mt={2}>
              <SwitchWithSubtitle
                checked={values.newCustomerOnly}
                onChange={() =>
                  setFieldValue('newCustomerOnly', !values.newCustomerOnly)
                }
                label='New Customers Only'
                subtitle='This Discount will only be eligible for new customers.'
              />
            </Grid>
            <Grid item mb={2}>
              <Body2 mb={4}>Photos</Body2>
              <Typography
                sx={{
                  color: (theme) => theme.palette.primary.main,
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center', // Align items vertically in the center
                  position: 'relative',
                  zIndex: 1,
                }}
                onClick={handleClick}
              >
                <UploadFile
                  sx={{
                    p: 0,
                    m: 0,
                    mr: 1,
                    cursor: 'pointer',
                  }}
                />
                Upload image(s)
                <input
                  id='fileInput'
                  style={{
                    display: 'none',
                  }}
                  ref={hiddenFileInput}
                  type='file'
                  onChange={onImageChange}
                />
              </Typography>
              <Grid container mt={2}>
                {uploadImages?.isLoading ? (
                  <Box
                    sx={{
                      display: 'flex',
                      justifyContent: 'center',
                      alignItems: 'center',
                      width: '100%',
                    }}
                  >
                    <Loading />
                  </Box>
                ) : (
                  images.map((image) => (
                    <ImageFile item={image.url} handleDelete={() => {}} />
                  ))
                )}
              </Grid>
            </Grid>
          </>
        )}
        <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
          <Button variant='outlined' onClick={() => navigate(-1)}>
            Cancel
          </Button>
          <Button
            sx={{ borderRadius: '10px !important', px: 4 }}
            variant='contained'
            type='submit'
            disabled={uploadImages?.isLoading}
          >
            Next
          </Button>
        </Box>
      </Grid>
    </form>
  );
};
