import { FC, useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
// import StyledDatePicker from '@flyksoft/modules/Components/StyledDatePicker/StyledDatePicker';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  useMediaQuery,
} from '@mui/material';
import { styled, useTheme } from '@mui/system';
import { DatePicker } from '@mui/x-date-pickers';
import { useAllGiftCardsArtwork } from 'apis/settings/artwork/useArtwork';
import {
  getAllGiftCardsPromoteResponse,
  postNewGiftCardPromoteRequest,
  UpdateGiftCardPromote,
} from 'apis/settings/promotions/getGiftCardsPromotion';
import { useCreateGiftCardPromotion } from 'apis/settings/promotions/useGiftCardsPromotion';
import dayjs from 'dayjs';
import { useFormik } from 'formik';

import { Body2, Box, Button } from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { DeleteSvg } from '@flyksoft/icons/svg';
import { Loading } from '@flyksoft/modules/Components/Share/Loading';
import { ROUTES } from '@flyksoft/routes/router';

const StyledDatePicker = styled(DatePicker)({
  flexShrink: 0,
  width: '245px',
  '& .MuiInputBase-root input': {
    padding: '11px 14px',
  },
});
interface NewGiftPromotionProps {
  EditData?: getAllGiftCardsPromoteResponse['results'][0];
  onClose: () => void;
}
export const NewGiftPromotion: FC<NewGiftPromotionProps> = ({
  EditData,
  onClose,
}) => {
  const { t } = useTranslation();
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const [startDate, setStartDate] = useState('');
  const navigate = useNavigate();
  const [showArtWork, setShowArtWork] = useState({
    showDialog: false,
    urlSelect: '',
  });
  const { data: artWork } = useAllGiftCardsArtwork();
  const { handleCreateNewGiftCardPromotion, isLoading } =
    useCreateGiftCardPromotion();
  const formik = useFormik<postNewGiftCardPromoteRequest>({
    initialValues: {
      name: '',
      description: '',
      value: 0,
      price: 0,
      startDate: '',
      endDate: '',
      image: '',
      id: undefined,
    },

    onSubmit: async (values) => {
      if (EditData) {
        await UpdateGiftCardPromote(values);
        onClose();
      } else {
        handleCreateNewGiftCardPromotion(values);
        onClose();
      }
      // console.log({ values });
    },

    // validationSchema: customerSchema,
  });

  useEffect(() => {
    if (EditData) {
      formik.setFieldValue('name', EditData.name);
      formik.setFieldValue('description', EditData.description);
      formik.setFieldValue('value', EditData.value);
      formik.setFieldValue('price', EditData.price);
      formik.setFieldValue('startDate', EditData.startDate);
      formik.setFieldValue('endDate', EditData.endDate);
      formik.setFieldValue('id', EditData.id);
    }
  }, [EditData]);

  if (isLoading) {
    return <Loading />;
  }
  return (
    <>
      <Grid container px={3} pb={0} direction={'column'}>
        {!EditData && (
          <>
            <Grid item>
              <Body2 mt={4} fontSize={20} fontWeight={600}>
                {t('Promotions')}
              </Body2>
            </Grid>
            <Grid item>
              <Body2
                mt={2}
                sx={{
                  color: '#808080',
                }}
              >
                {t(
                  'A promotion allows customers to purchase a gift card for a set amount.'
                )}
              </Body2>
            </Grid>
          </>
        )}
        <Grid item mt={4}>
          <Grid
            container
            p={2}
            lg={8}
            sx={{
              borderRadius: (theme: any) => theme.spacing(2.5),
              border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
              backgroundColor: (theme: any) => theme.palette.background.paper,
              width: '600px', // Default width for larger screens
              [theme.breakpoints.down('sm')]: {
                width: 'auto', // Set width to auto for screens under 800px
              },
              height: 'fit-content',
            }}
            direction='column'
          >
            <Grid item mb={3}>
              {EditData && EditData ? (
                <Body2 fontWeight={600} fontSize={20} mt={2}>
                  {t('Edit Gift Card Promotion')}
                </Body2>
              ) : (
                <Body2 fontWeight={600} fontSize={20} mt={2}>
                  {t('New Gift Card Promotion')}
                </Body2>
              )}
            </Grid>
            <Grid item mb={2} mr={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                {t('Display Name')}
              </Body2>
              <InputText
                name='name'
                size='small'
                placeholder='e.g. Valentins day special'
                value={formik.values.name}
                onChange={formik.handleChange}
              />
              <Body2 fontSize={12}>
                {t(
                  'Customers will see this as the name of the promotion when they buy gift cards online.'
                )}
              </Body2>
            </Grid>
            <Grid item mb={2} mr={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                {t('Description')}
              </Body2>
              <InputText
                name='description'
                size='small'
                multiline
                rows={3}
                placeholder='What is this promotion all about?'
                value={formik.values.description}
                onChange={formik.handleChange}
              />
            </Grid>
            <Grid item mb={2} mr={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                {t('Gift Card Value')}
              </Body2>
              <InputText
                name='value'
                size='small'
                type='number'
                placeholder='e.g. AED 100.00'
                value={formik.values.value}
                onChange={formik.handleChange}
              />
            </Grid>
            <Grid item mb={2} mr={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                {t('Sale Price')}
              </Body2>
              <InputText
                size='small'
                placeholder='e.g. AED 50.00'
                name='price'
                type='number'
                value={formik.values.price}
                onChange={formik.handleChange}
              />
              <Body2 fontSize={12}>
                {t(
                  'This is the price that people have to pay to buy this gift card.'
                )}
              </Body2>
            </Grid>
            <Grid item mb={2} mr={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                {t('Start Date')}
              </Body2>
              <StyledDatePicker
                sx={{
                  width: '100%',
                  '& .MuiInputBase-root input': {
                    padding: '11px 14px',
                  },
                }}
                name={'startDate'}
                // value={formik.values.startDate}
                format='DD-MM-YYYY'
                // defaultValue={formik.values.startDate}
                onChange={(e: any) => {
                  formik.setFieldValue(
                    'startDate',
                    dayjs(e).format('DD-MM-YYYY')
                  );
                }}
              />
              {/* <Select
                // onChange={(value) => {
                //   setStartDate(value);
                // }}
                defaultValue='February 6, 2024'
                fullWidth
              >
                {[
                  { value: 'After 1 month', lable: 'After 1 month' },
                  { value: 'After 2 month', lable: 'After 2 month' },
                ].map((i) => (
                  <MenuItem value={i.value}>{i.lable}</MenuItem>
                ))}
              </Select> */}
              <Body2 fontSize={12}>
                {t('This promotion will be active starting')}
                {dayjs(formik.values.startDate).format('DD-MM-YYYY')}
              </Body2>
            </Grid>
            <Grid item mb={2} mr={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                {t('End Date')}
              </Body2>
              {/* {dayjs(formik.values.endDate).format('DD-MM-YYYY')} */}
              <StyledDatePicker
                sx={{
                  width: '100%',
                  '& .MuiInputBase-root input': {
                    padding: '11px 14px',
                  },
                }}
                name={'endDate'}
                format='DD-MM-YYYY'
                // value={formik.values.endDate}
                // defaultValue={formik.values.endDate}
                // onChange={formik.handleChange}
                onChange={(e: any) => {
                  formik.setFieldValue(
                    'endDate',
                    dayjs(e).format('DD-MM-YYYY')
                  );
                }}

                // value={dayjs(formik.values.endDate).format('DD-MM-YYYY')}
                // onChange={formik.handleChange}
                // renderInput={(params) => <TextField {...params} />}
              />
              {/* <Select
                // onChange={(value) => {
                //   setStartDate(value);
                // }}
                defaultValue='No end date'
                fullWidth
              >
                {[
                  { value: 'After 1 month', lable: 'After 1 month' },
                  { value: 'After 2 month', lable: 'After 2 month' },
                ].map((i) => (
                  <MenuItem value={i.value}>{i.lable}</MenuItem>
                ))}
              </Select> */}
              <Body2 fontSize={12}>
                {t('This promotion will stay active until')}{' '}
                {dayjs(formik.values.endDate).format('DD-MM-YYYY')}.
              </Body2>
            </Grid>
            <Grid item mb={2} mr={3}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                }}
                mb={2}
              >
                {t('Photo')}
              </Body2>
              {showArtWork.urlSelect ? (
                <Box
                  width={'200px'}
                  paddingRight={'10px'}
                  display={'flex'}
                  justifyItems={'center'}
                  alignItems={'center'}
                  justifyContent={'space-around'}
                  border={1}
                  borderRadius={'15px'}
                  overflow={'hidden'}
                >
                  <div>
                    <img src={showArtWork.urlSelect} alt='' width={'100%'} />
                  </div>

                  <DeleteSvg
                    onClick={() => {
                      setShowArtWork({ urlSelect: '', showDialog: false });
                    }}
                    sx={{ width: '20px', height: '20px', ml: '10px' }}
                  />
                </Box>
              ) : (
                <Body2
                  onClick={() => {
                    setShowArtWork({ ...showArtWork, showDialog: true });
                  }}
                  fontSize={12}
                  sx={{ cursor: 'pointer' }}
                  color={'Highlight'}
                  borderBottom={'1px solid Highlight'}
                  display={'inline-block'}
                >
                  {t('Select Image')}
                </Body2>
              )}
            </Grid>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button
                variant='outlined'
                onClick={() => {
                  navigate(ROUTES.SETTING_GIFT_CARD_SCREEN_PROMOTION.main.href);
                  onClose();
                }}
              >
                {t('Cancel')}
              </Button>
              <Button
                sx={{ px: 4 }}
                variant='contained'
                onClick={(e) => {
                  e.preventDefault();
                  formik.handleSubmit();
                }}
              >
                {t('Save')}
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Grid>

      <Dialog
        fullScreen={fullScreen}
        open={showArtWork.showDialog}
        onClose={setShowArtWork}
        aria-labelledby='responsive-dialog-title'
        sx={{
          '& .MuiPaper-root': {
            borderRadius: '30px', // Set the desired border radius here
          },
        }}
      >
        <DialogTitle
          id='responsive-dialog-title'
          textAlign={'center'}
          mt={'63px'}
          fontSize={'24px'}
          fontWeight={'600px'}
          mb={'32px'}
        >
          {t('Select Image')}
        </DialogTitle>
        <DialogContent>
          <Box display={'flex'} flexWrap={'wrap'} gap={4}>
            {artWork &&
              artWork.artworks.map((item) => (
                <Box
                  onClick={() => {
                    formik.setFieldValue('image', item.file);
                    setShowArtWork({ ...showArtWork, urlSelect: item.url });
                  }}
                  border={
                    formik.values.image === item.file
                      ? '1px solid ActiveBorder'
                      : 'none'
                  }
                  borderRadius={
                    formik.values.image === item.file ? '15px' : '0'
                  }
                >
                  <img
                    src={item.url}
                    style={{
                      width: '250px',
                      height: '150px',
                    }}
                  />
                </Box>
              ))}
            {artWork &&
              artWork.statics.map((item) => (
                <Box
                  onClick={() => {
                    formik.setFieldValue('image', item.file);
                    setShowArtWork({ ...showArtWork, urlSelect: item.url });
                  }}
                  border={
                    formik.values.image === item.file
                      ? '1px solid ActiveBorder'
                      : 'none'
                  }
                  borderRadius={
                    formik.values.image === item.file ? '15px' : '0'
                  }
                >
                  <img
                    src={item.url}
                    style={{
                      width: '250px',
                      height: '150px',
                    }}
                  />
                </Box>
              ))}
          </Box>
        </DialogContent>
        <DialogActions
          sx={{
            display: 'flex',
            justifyContent: 'center',
            gap: '24px',
            mb: '40px',
          }}
        >
          <Button
            autoFocus
            onClick={() => setShowArtWork({ showDialog: false, urlSelect: '' })}
            variant='outlined'
            color='secondary'
            sx={{ borderRadius: '10px', px: '40px' }}
          >
            {t('Cancel')}
          </Button>
          <Button
            disabled={!formik.values.image}
            onClick={() =>
              setShowArtWork({ ...showArtWork, showDialog: false })
            }
            autoFocus
            variant='contained'
            color='primary'
            sx={{ px: '40px' }}
          >
            {t('Add')}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};
