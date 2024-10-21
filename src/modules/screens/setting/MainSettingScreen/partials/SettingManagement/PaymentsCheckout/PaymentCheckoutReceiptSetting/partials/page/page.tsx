import { useTheme } from '@mui/system';
import { useUploadImages } from 'apis/File/fileApi';
import { receiptDetilasProps } from 'apis/settings/receipt/receiptApi';
import {
  usedeleteImageReceiptDetials,
  useReceiptDetials,
  useupdateImageReceiptDetials,
  useupdateReceiptDetials,
} from 'apis/settings/receipt/useReceipt';
import { useFormik } from 'formik';
import { useSetAtom } from 'jotai';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';

import { Button, MenuItem, Select } from '@flyksoft/design/components';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  Box,
  FormControlLabel,
  Grid,
  Switch
} from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { UploadFile } from '@flyksoft/icons/svg/common/UploadFile';
import { ImageFile } from '@flyksoft/modules/Components/ImageFile';
import { alertAtom } from '@flyksoft/modules/layouts/MainLayout/MainLayout';

export const Page = () => {
  const theme = useTheme();
  const [imagesurl, setImagesurl] = useState<string | undefined>(undefined);
  const hiddenFileInput = useRef<HTMLInputElement>(null);
  const setAlert = useSetAtom(alertAtom);
  const { t } = useTranslation();
  const uploadImages = useUploadImages();
  const { data } = useReceiptDetials();
  const updateReceiptDetials = useupdateReceiptDetials();
  const updateImageReceiptDetials = useupdateImageReceiptDetials();
  const deleteImageReceiptDetials = usedeleteImageReceiptDetials();
  const formik = useFormik<receiptDetilasProps>({
    initialValues: {
      margin: {
        right: 0,
        left: 0,
        top: 0,
        bottom: 0,
      },
      header: '',
      footer: '',
      dateType: 'date',
      discountText: '',
      vatText: '',
      changeText: '',
      subtotalText: '',
      grandtotalText: '',
      enableShowEmployee: false,
      enableAutoPrint: false,
      enableHideQuantity: false,
      enableHideVat: false,
      enableHideChange: false,
      enableHidePaymentMethod: false,
    },

    onSubmit: async (values) => {
      try {
        await updateReceiptDetials.mutateAsync({ ...values });
      } catch (error) {
        console.error(error);
      }
    },

    // validationSchema: customerSchema,
  });

  async function onImageChange(e: any) {
    if (e.target.files) {
      const targetFile = e.target.files[0];
      const newImages = {
        file: targetFile,
        url: URL.createObjectURL(targetFile),
      };
      try {
        await uploadImages.mutateAsync([newImages.file]).then(async () => { });
      } catch (error) {
        setAlert({
          open: true,
          message: String(error),
          severity: 'error',
        });
      }
    }
  }
  useEffect(() => {
    const uploadData: any = uploadImages.data;
    if (uploadData) {
      formik.setFieldValue('image', uploadData.results[0].file);
      try {
        updateImageReceiptDetials.mutateAsync(uploadData.results[0].file);
        // const imageUrl = URL.createObjectURL(targetFile);
        // setImagesurl(imageUrl);
        setAlert({
          open: true,
          message: 'Image upload successfuly!',
          severity: 'success',
        });
      } catch (error) { }
    }
  }, [uploadImages.data]);
  const handlePictureDelete = async (link: string) => {
    console.log('delete');
    await deleteImageReceiptDetials.mutateAsync();
    setImagesurl(undefined);
  };

  const handleClick = (event: any) => {
    hiddenFileInput.current?.click();
  };

  useEffect(() => {
    if (data) {
      data.image && setImagesurl(data.image);
      // console.log("==========>", data, data.image?.split('/'))
      formik.setValues({
        ...data,
        image: data.image?.split('/')[data.image?.split('/').length - 1],
      });
    }
  }, [data]);

  // useEffect(() => {
  //   console.log(formik.values);
  // }, [formik.values]);

  return (
    <>
      <Grid
        container
        p={2}
        mb={5}
        lg={12}
        sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme: any) => theme.palette.background.paper,
          width: 'auto',
          [theme.breakpoints.down('sm')]: {
            width: 'auto',
          },
        }}
        direction='column'
        mt={4}
      >
        <Grid item>
          <Body2 mb={1} fontWeight={500} fontSize={13}>
            {t('Header Text')}
          </Body2>
          <InputText
            sx={{
              '& .MuiInputBase-root': {
                borderColor: (theme) => theme.palette.grey['200'],
                bgcolor: '#FCFCFC',
              },
            }}
            placeholder={'Enter the header text'}
            name='header'
            value={formik.values.header}
            multiline
            rows={2}
            onChange={formik.handleChange}
          />
        </Grid>
        <Grid item mt={3}>
          <Body2 mb={1} fontWeight={500} fontSize={13}>
            {t('Footer Text')}
          </Body2>
          <InputText
            defaultValue={'Enter the footer text'}
            name='footer'
            value={formik.values.footer}
            multiline
            rows={2}
            onChange={formik.handleChange}
            sx={{
              '& .MuiInputBase-root': {
                borderColor: (theme) => theme.palette.grey['200'],
                bgcolor: '#FCFCFC',
              },
            }}
          />
        </Grid>
        <Grid
          container
          direction={'row'}
          mt={4}
          justifyContent={'space-between'}
        >
          <Grid item lg={2.5} xs={5.5}>
            {' '}
            <Body2 mb={1} fontWeight={500} fontSize={13}>
              {t('Margin right')}
            </Body2>
            <InputText
              inputProps={{
                style: {
                  padding: '.3rem',
                  height: '30px',
                },
              }}
              name='margin.right'
              value={formik.values.margin.right}
              onChange={formik.handleChange}
              sx={{
                '& .MuiInputBase-root': {
                  borderColor: (theme) => theme.palette.grey['200'],
                  bgcolor: '#FCFCFC',
                },
              }}
            />
          </Grid>
          <Grid item lg={2.5} xs={5.5}>
            {' '}
            <Body2 mb={1} fontWeight={500} fontSize={13}>
              {t('Margin Left')}
            </Body2>
            <InputText
              inputProps={{
                style: {
                  padding: '.3rem',
                  height: '30px',
                },
              }}
              name='margin.left'
              value={formik.values.margin.left}
              onChange={formik.handleChange}
              sx={{
                '& .MuiInputBase-root': {
                  borderColor: (theme) => theme.palette.grey['200'],
                  bgcolor: '#FCFCFC',
                },
              }}
            />
          </Grid>
          <Grid item lg={2.5} xs={5.5}>
            <Body2 mb={1} fontWeight={500} fontSize={13}>
              {t('Margin Top')}
            </Body2>
            <InputText
              inputProps={{
                style: {
                  padding: '.3rem',
                  height: '30px',
                },
              }}
              name='margin.top'
              value={formik.values.margin.top}
              onChange={formik.handleChange}
              sx={{
                '& .MuiInputBase-root': {
                  borderColor: (theme) => theme.palette.grey['200'],
                  bgcolor: '#FCFCFC',
                },
              }}
            />
          </Grid>
          <Grid item lg={2.5} xs={5.5}>
            <Body2 mb={1} fontWeight={500} fontSize={13}>
              {t('Margin Bottom')}
            </Body2>
            <InputText
              inputProps={{
                style: {
                  padding: '.3rem',
                  height: '30px',
                },
              }}
              name='margin.bottom'
              value={formik.values.margin.bottom}
              onChange={formik.handleChange}
              sx={{
                '& .MuiInputBase-root': {
                  borderColor: (theme) => theme.palette.grey['200'],
                  bgcolor: '#FCFCFC',
                },
              }}
            />
          </Grid>
        </Grid>
        <Grid
          container
          direction={'row'}
          mt={4}
          justifyContent={'space-between'}
        >
          <Grid item lg={2.5} xs={5.5}>
            <Body2 mb={1} fontWeight={500} fontSize={13}>
              {t('Date Type')}
            </Body2>
            <Select
              name='dateType'
              value={formik.values.dateType}
              onChange={(e) => {
                console.log(e), formik.setFieldValue('dateType', e);
              }}
              fullWidth
              sx={{
                borderColor: (theme) => theme.palette.grey['200'],
                bgcolor: '#FCFCFC',
                width: '100%',
                '& .MuiInputBase-root': {
                  borderColor: (theme) => theme.palette.grey['200'],
                },
              }}
            >
              {[
                { value: 'date', lable: 'Date' },
                { value: 'dateTime', lable: 'Date and Time' },
                { value: 'time', lable: 'Time' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item lg={2.5} xs={5.5}>
            {' '}
            <Body2 mb={1} fontWeight={500} fontSize={13}>
              {t(' Discount Text')}
            </Body2>
            <InputText
              sx={{
                '& .MuiInputBase-root': {
                  borderColor: (theme) => theme.palette.grey['200'],
                  bgcolor: '#FCFCFC',
                },
              }}
              inputProps={{
                style: {
                  padding: '.3rem',
                  height: '30px',
                },
              }}
              name='discountText'
              value={formik.values.discountText}
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item lg={2.5} xs={5.5}>
            {' '}
            <Body2 mb={1} fontWeight={500} fontSize={13}>
              {t('Vat Text')}
            </Body2>
            <InputText
              inputProps={{
                style: {
                  padding: '.3rem',
                  height: '30px',
                },
              }}
              name='vatText'
              value={formik.values.vatText}
              onChange={formik.handleChange}
              sx={{
                '& .MuiInputBase-root': {
                  borderColor: (theme) => theme.palette.grey['200'],
                  bgcolor: '#FCFCFC',
                },
              }}
            />
          </Grid>
          <Grid item lg={2.5} xs={5.5}>
            {' '}
            <Body2 mb={1} fontWeight={500} fontSize={13}>
              {t('Change Text')}
            </Body2>
            <InputText
              inputProps={{
                style: {
                  padding: '.3rem',
                  height: '30px',
                },
              }}
              name='changeText'
              value={formik.values.changeText}
              onChange={formik.handleChange}
              sx={{
                '& .MuiInputBase-root': {
                  borderColor: (theme) => theme.palette.grey['200'],
                  bgcolor: '#FCFCFC',
                },
              }}
            />
          </Grid>
        </Grid>
        <Grid
          container
          direction={'row'}
          mt={4}
          justifyContent={'space-between'}
        >
          <Grid item lg={5.7} xs={5.5}>
            <Body2 mb={1} fontWeight={500} fontSize={13}>
              {t('Subtotal Text')}
            </Body2>
            <InputText
              inputProps={{
                style: {
                  padding: '.3rem',
                  height: '30px',
                },
              }}
              sx={{
                '& .MuiInputBase-root': {
                  borderColor: (theme) => theme.palette.grey['200'],
                  bgcolor: '#FCFCFC',
                },
              }}
              name='subtotalText'
              value={formik.values.subtotalText}
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item lg={5.7} xs={5.5}>
            <Body2 mb={1} fontWeight={500} fontSize={13}>
              {t('Grand-total Text')}
            </Body2>
            <InputText
              inputProps={{
                style: {
                  padding: '.3rem',
                  height: '30px',
                },
              }}
              name='grandtotalText'
              value={formik.values.grandtotalText}
              onChange={formik.handleChange}
              sx={{
                '& .MuiInputBase-root': {
                  borderColor: (theme) => theme.palette.grey['200'],
                  bgcolor: '#FCFCFC',
                },
              }}
            />
          </Grid>
        </Grid>
        <Grid mt={4} container direction={'column'}>
          <Grid item>
            <FormControlLabel
              name='enableShowEmployee'
              sx={{
                marginTop: ' .5rem',
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  sx={{ mr: 2 }}
                  size='medium'
                  checked={formik.values.enableShowEmployee}
                  onChange={formik.handleChange}
                />
              }
              label={t('Show Employee')}
            />
          </Grid>

          <Grid item container spacing={2} alignItems="center">
            <Grid item>
              <FormControlLabel
                name='enableAutoPrint'
                sx={{
                  marginTop: ' .5rem',
                  '& .MuiTypography-root': {
                    fontSize: '14px',
                    fontWeight: 500,
                  },
                }}
                control={
                  <Switch
                    sx={{ mr: 2 }}
                    size='medium'
                    checked={formik.values.enableAutoPrint}
                    onChange={formik.handleChange}
                  />
                }
                label={t('Enable Auto Print')}
              />
            </Grid>

          </Grid>
          <Grid item>
            <FormControlLabel
              name='enableHideQuantity'
              sx={{
                marginTop: ' .5rem',
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  sx={{ mr: 2 }}
                  size='medium'
                  checked={formik.values.enableHideQuantity}
                  onChange={formik.handleChange}
                />
              }
              label={t('Hide item Quantity')}
            />
          </Grid>
          <Grid item>
            <FormControlLabel
              sx={{
                marginTop: ' .5rem',
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              name='enableHideVat'
              control={
                <Switch
                  sx={{ mr: 2 }}
                  size='medium'
                  checked={formik.values.enableHideVat}
                  onChange={formik.handleChange}
                />
              }
              label={t('Hide Vat')}
            />
          </Grid>
          <Grid item>
            <FormControlLabel
              sx={{
                marginTop: ' .5rem',
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  name='enableHideChange'
                  sx={{ mr: 2 }}
                  size='medium'
                  checked={formik.values.enableHideChange}
                  onChange={formik.handleChange}
                />
              }
              label={t('Hide Change')}
            />
          </Grid>
          <Grid item>
            <FormControlLabel
              sx={{
                marginTop: ' .5rem',
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  name='enableHidePaymentMethod'
                  sx={{ mr: 2 }}
                  size='medium'
                  checked={formik.values.enableHidePaymentMethod}
                  onChange={formik.handleChange}
                />
              }
              label={t('Hide Payment method')}
            />
          </Grid>
        </Grid>
        <Grid item mt={4}>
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
                fontSize: '16px',
                fontWeight: '500',
              }}
            />
            {t('Upload Logo')}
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

          {imagesurl && (
            <Grid container mt={2}>
              <ImageFile item={imagesurl} handleDelete={handlePictureDelete} />
            </Grid>
          )}
        </Grid>
        <Grid item mt={2}>
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
            <Button variant='outlined' onClick={() => console.log('')}>
              {t('Cancel')}
            </Button>
            <Button
              sx={{ px: 4 }}
              variant='contained'
              onClick={() => formik.handleSubmit()}
            >
              {t('Save')}
            </Button>
          </Box>
        </Grid>
      </Grid>
    </>
  );
};
