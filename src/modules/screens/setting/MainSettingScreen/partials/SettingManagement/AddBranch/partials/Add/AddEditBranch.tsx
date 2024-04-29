import { ChangeEvent, useMemo, useRef, useState } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Checkbox,
  FormControlLabel,
  GridProps,
  ListItemText,
  Radio,
  RadioGroup,
  Theme,
  Typography,
} from '@mui/material';
import { useTheme } from '@mui/system';
import { useUploadImages } from 'apis/File/fileApi';
import { useVerifyEmail, useVerifyMobile } from 'apis/settings/branchApis';
import {
  useAddBranch,
  useEditBranch,
  useGetBranch,
} from 'apis/settings/Business/branch';
import { Formik, FormikProps } from 'formik';
import { joinPhonePrefixAndNumber } from 'helpers/phone';
import { MuiTelInput } from 'mui-tel-input';
import { branchUploadSchema } from 'schemas';
import { DEFAULT_BRANCH, TBranch } from 'types/business';
import { TFile } from 'types/common';

import { Body2, Box, Button, MenuItem } from '@flyksoft/design/components';
import FormikInputText from '@flyksoft/design/components/formik/FormikInputText';
import FormikSelect from '@flyksoft/design/components/formik/FormikSelect';
import { Grid } from '@flyksoft/design/components/importer';
import { UploadFile } from '@flyksoft/icons/svg/common/UploadFile';
import { ImageFile } from '@flyksoft/modules/screens/product/MainProductScreen/AddProduct/partials/ImageFile';
import { ROUTES } from '@flyksoft/routes/router';

import MapComponent from '../../../../../../../../Components/Share/MapComponent';

export const AddEditBranch = () => {
  const navigate = useNavigate();
  const hiddenFileInput = useRef<HTMLInputElement>(null);
  const theme = useTheme();
  const [mobileVerificationSent, setMobileVerificationSent] = useState(false);
  const [emailVerificationSent, setEmailVerificationSent] = useState(false);
  const { requestMobileVerifyCode, isLoading: sendMobileCodeLoading } =
    useVerifyMobile();
  const { requestEmailVerifyCode, isLoading: sendEmailCodeLoading } =
    useVerifyEmail();
  const [searchParams] = useSearchParams();
  const { addBranch, isLoading: addBranchLoading } = useAddBranch();
  const { editBranch, isLoading: editBranchLoading } = useEditBranch();
  const isInEditMode = !!searchParams.get('id');
  const { branch } = useGetBranch(searchParams.get('id') as string);
  const { mutateAsync: uploadFile, isLoading: uploadingFiles } =
    useUploadImages();

  const handleSendMobileCode = async (formik: FormikProps<TBranch>) => {
    try {
      await requestMobileVerifyCode(formik.values.phone!);
      setMobileVerificationSent(true);
    } catch (e) {
      console.log(e);
    }
  };

  const handleSendEmailCode = async (formik: FormikProps<TBranch>) => {
    try {
      await requestEmailVerifyCode(formik.values.email);
      setEmailVerificationSent(true);
    } catch (e) {
      console.log(e);
    }
  };

  const containerStyles = useMemo(
    () =>
      ({
        m: { sm: 2, md: 2, lg: 5 },
        mr: { sm: 0, md: 0, lg: 15 },
        ml: { xl: 5, lg: 5 },
        p: 2,
        lg: isInEditMode ? 8 : null,
        sx: {
          borderRadius: (theme: Theme) => theme.spacing(2.5),
          border: (theme: Theme) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme: Theme) => theme.palette.background.paper,
          width: isInEditMode ? 'auto' : '600px',
          [theme.breakpoints.down('sm')]: {
            width: isInEditMode ? 'auto' : '600px', // Adjust as needed for screens under 800px
          },
        },
        direction: 'column',
      }) as GridProps<'form'>,
    [isInEditMode]
  );

  async function onImageChange(
    e: ChangeEvent<HTMLInputElement>,
    formik: FormikProps<TBranch>
  ) {
    if (e.target.files) {
      const res = (await uploadFile([...e.target.files])) as {
        results: TFile[];
      };
      if (res) {
        formik.setFieldValue('images', [
          ...(formik.values.images || []),
          ...res.results,
        ]);
      }
    }
  }

  const handleSelectImage = () => {
    hiddenFileInput.current?.click();
  };

  const handlePictureDelete = (link: TFile, formik: FormikProps<TBranch>) => {
    formik.setFieldValue(
      'images',
      formik.values.images?.filter((i) => i.url !== link.url) || []
    );
  };
  return (
    <Formik<TBranch>
      initialValues={branch || DEFAULT_BRANCH}
      validationSchema={branchUploadSchema}
      onSubmit={async (values, actions) => {
        const { profile, images, id, ...newValues } = values;
        const newImages = images?.map((x) => x.file);
        const newProfile = profile?.file;
        if (isInEditMode) {
          await editBranch({
            id,
            images: newImages || [],
            profile: newProfile,
            ...newValues,
          });
        } else {
          await addBranch({
            images: newImages || [],
            profile: newProfile,
            ...newValues,
          });
        }
        navigate(ROUTES.SETTING_BRANCHES.main.href);
        actions.resetForm();
      }}
      enableReinitialize
    >
      {(props) => (
        <Grid
          component='form'
          {...containerStyles}
          direction='column'
          onSubmit={props.handleSubmit}
        >
          <Grid item mb={3}>
            <Body2
              sx={{
                color: (theme) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: '20px',
              }}
              mb={4}
              mt={2}
            >
              {isInEditMode ? 'Edit Branch' : 'New Branch'}
            </Body2>
            <Grid item mb={2}>
              <Body2
                sx={{
                  color: (theme) => theme.palette.text.primary,
                  fontWeight: 600,
                  fontSize: 13,
                }}
                mb={1}
              >
                Branch Name
              </Body2>
              <FormikInputText
                name='name'
                placeholder='Beautiful Minds Salon'
              />
            </Grid>
            <Grid item mb={2}>
              <Body2
                sx={{
                  color: (theme) => theme.palette.text.primary,
                  fontWeight: 600,
                  fontSize: 13,
                }}
                mb={1}
              >
                Address
              </Body2>
              <FormikInputText name='address' placeholder='Address' />
            </Grid>
            <Grid item mb={2}>
              <Body2
                sx={{
                  color: (theme) => theme.palette.text.primary,
                  fontWeight: 600,
                  fontSize: 13,
                }}
                mb={1}
              >
                City
              </Body2>
              <FormikInputText name='city' placeholder='City' />
            </Grid>
            <Grid item mb={2}>
              <Grid container sx={{ justifyContent: 'space-between' }}>
                <Grid item lg={5}>
                  <Body2
                    sx={{
                      color: (theme) => theme.palette.text.primary,
                      fontWeight: 600,
                      fontSize: 13,
                    }}
                    mb={1}
                  >
                    State
                  </Body2>
                  <FormikInputText name='state' placeholder='State' />
                </Grid>
                <Grid item lg={5}>
                  <Body2
                    sx={{
                      color: (theme) => theme.palette.text.primary,
                      fontWeight: 600,
                      fontSize: 13,
                    }}
                    mb={1}
                  >
                    Zip Code
                  </Body2>
                  <FormikInputText name='zipcode' placeholder='Zip Code' />
                </Grid>
              </Grid>
            </Grid>
            <Grid item mb={2}>
              <Body2
                sx={{
                  color: (theme) => theme.palette.text.primary,
                  fontWeight: 600,
                  fontSize: 13,
                }}
                mb={1}
              >
                Branch Type
              </Body2>

              <FormikSelect name='tags' multiple placeholder='Select Category'>
                {[
                  'haircutAndStyling',
                  'facialsAndSkincare',
                  'nailServices',
                  'lashesAndEyebrows',
                  'massages',
                  'waxingAndSugaring',
                  'injectablesAndFillers',
                  'tattoosAndPiercings',
                  'makeup',
                  'barbering',
                  'hairExtensions',
                  'other',
                ].map((i) => (
                  <MenuItem key={i} value={i}>
                    <Checkbox
                      checked={
                        !!props.values.tags?.find((x) => {
                          if (x === i) {
                            return true;
                          }
                        })
                      }
                    />
                    <ListItemText primary={i} />
                  </MenuItem>
                ))}
              </FormikSelect>
            </Grid>
            <Grid item mb={2}>
              <Body2
                sx={{
                  color: (theme) => theme.palette.text.primary,
                  fontWeight: 600,
                  fontSize: 13,
                }}
                mb={1}
              >
                Gender
              </Body2>
              <FormikSelect name='gender' fullWidth placeholder='Select gender'>
                {[
                  { value: 'female', lable: 'For Female' },
                  { value: 'male', lable: 'For Male' },
                  { value: 'unisex', lable: 'Unisex' },
                ].map((i) => (
                  <MenuItem value={i.value}>{i.lable}</MenuItem>
                ))}
              </FormikSelect>
            </Grid>
            <Grid item sx={{ position: 'relative', overflow: 'hidden' }}>
              <MapComponent
                location={props.values.location!}
                onLocationChange={(location) =>
                  props.setFieldValue('location', location)
                }
              />
            </Grid>
            <Grid item>
              <Body2
                sx={{
                  color: (theme) => theme.palette.text.primary,
                  fontWeight: 600,
                  fontSize: 13,
                }}
                mb={1}
              >
                Description
              </Body2>
              <FormikInputText
                name='description'
                placeholder='Enter description'
              />
            </Grid>
            <Grid item mt={4} mb={4}>
              <Body2 fontSize={16} fontWeight={600}>
                Contact Details
              </Body2>
            </Grid>
            <Grid item mb={3}>
              <Body2
                sx={{
                  color: (theme) => theme.palette.text.primary,
                  fontWeight: 600,
                  fontSize: 13,
                }}
                mb={1}
              >
                Email
              </Body2>
              <FormikInputText
                name='email'
                placeholder='mohammadib2024@gmail.com'
              />
            </Grid>
            <Grid item mb={3}>
              <Body2
                sx={{
                  color: (theme) => theme.palette.text.primary,
                  fontWeight: 600,
                  fontSize: 13,
                }}
                mb={1}
              >
                Phone Number
              </Body2>
              <MuiTelInput
                defaultCountry='AE'
                sx={{
                  '& .MuiButtonBase-root': {
                    border: 'none',
                    backgroundColor: 'inherit',
                    borderRadius: 0,
                    '&:hover': {
                      backgroundColor: 'transparent',
                    },
                  },
                }}
                size='small'
                value={
                  props.values.phone
                    ? props.values.phone.prefix + props.values.phone.number
                    : ''
                }
                onChange={(_, inputInfo) => {
                  props.setFieldValue('phone', {
                    prefix: '+' + inputInfo.countryCallingCode,
                    number: inputInfo.nationalNumber,
                  });
                }}
              />
            </Grid>
            <Grid item mt={2} mb={4}>
              <Body2 mb={2} fontSize={16} fontWeight={600}>
                Taxes
              </Body2>
              <Body2 sx={{ color: '#808080' }} fontWeight={500} fontSize={14}>
                Tax rates will be automatically applied at checkout. You can
                turn them off for specific services and products if needed.
              </Body2>
            </Grid>
            <Grid item mt={2} mb={2}>
              <Body2
                sx={{
                  color: (theme) => theme.palette.text.primary,
                  fontWeight: 600,
                  fontSize: 13,
                }}
                mb={1}
              >
                Service Tax Rate
              </Body2>
              <FormikInputText
                name='serviceTax'
                placeholder='5%'
                type='number'
              />
            </Grid>
            <Grid item mb={2}>
              <Body2
                sx={{
                  color: (theme) => theme.palette.text.primary,
                  fontWeight: 600,
                  fontSize: 13,
                }}
                mb={1}
              >
                Product Tax Rate
              </Body2>
              <FormikInputText
                name='productTax'
                placeholder='5%'
                type='number'
              />
            </Grid>

            <Grid item mb={4} mt={4}>
              <Body2 fontSize={16} fontWeight={600}>
                Tax
              </Body2>
            </Grid>
            <Grid item mb={2}>
              <RadioGroup {...props.getFieldProps('vatType')} name='vatType'>
                <FormControlLabel
                  control={<Radio />}
                  value='including'
                  label='Including'
                />
                <FormControlLabel
                  value='excluding'
                  control={<Radio />}
                  label='Excluding'
                />
              </RadioGroup>
              {props.errors.vatType && (
                <Typography
                  variant='body1'
                  color={(theme) => theme.palette.error.main}
                >
                  {props.errors.vatType}
                </Typography>
              )}
            </Grid>

            {(props.values.email || props.values.phone?.number) && (
              <>
                <Grid item mb={4} mt={4}>
                  <Body2 fontSize={16} fontWeight={600}>
                    Verification
                  </Body2>
                </Grid>
                {props.values.email && (
                  <Grid item mb={2}>
                    <Body2
                      sx={{
                        color: (theme) => theme.palette.text.primary,
                        fontWeight: 600,
                        fontSize: 13,
                      }}
                      mb={1}
                    >
                      Enter the 6-digit code we sent to{' '}
                      <b>{props.values.email}</b>
                    </Body2>
                    <FormikInputText
                      name='emailCode'
                      placeholder='Verification code'
                    />
                    <Box
                      component='button'
                      type='button'
                      onClick={() =>
                        emailVerificationSent
                          ? undefined
                          : () => handleSendEmailCode(props)
                      }
                      disabled={sendEmailCodeLoading}
                      sx={{ all: 'unset', cursor: 'pointer' }}
                    >
                      <Body2 fontSize={11} fontWeight={500}>
                        {emailVerificationSent
                          ? 'Verification sent'
                          : 'Send a new code'}
                      </Body2>
                    </Box>
                  </Grid>
                )}
                {props.values.phone?.number && (
                  <Grid item mb={2}>
                    <Body2
                      sx={{
                        color: (theme) => theme.palette.text.primary,
                        fontWeight: 600,
                        fontSize: 13,
                      }}
                      mb={1}
                    >
                      Enter the 6-digit code we sent to{' '}
                      {joinPhonePrefixAndNumber(props.values.phone)}
                    </Body2>
                    <FormikInputText
                      name='mobileCode'
                      placeholder='Verification code'
                    />
                    <Box
                      component='button'
                      type='button'
                      onClick={() =>
                        mobileVerificationSent
                          ? undefined
                          : () => handleSendMobileCode(props)
                      }
                      disabled={sendMobileCodeLoading}
                      sx={{ all: 'unset', cursor: 'pointer' }}
                    >
                      <Body2 fontSize={11} fontWeight={500}>
                        {mobileVerificationSent
                          ? 'Verification sent'
                          : 'Send a new code'}
                      </Body2>
                    </Box>
                  </Grid>
                )}
              </>
            )}
            <Grid item>
              <Body2 fontSize={16} fontWeight={600}>
                Photos
              </Body2>
            </Grid>
            <Grid item mt={4} sx={{ display: 'flex', justifyContent: 'row' }}>
              <UploadFile
                sx={{
                  p: 0,
                  m: 0,
                  mr: 1,
                  cursor: 'pointer',
                }}
                onClick={handleSelectImage}
              />
              <Body2
                onClick={handleSelectImage}
                sx={{ color: '#5546A0', cursor: 'pointer' }}
              >
                Upload image(s)
              </Body2>
              <input
                disabled={uploadingFiles}
                id='fileInput'
                style={{
                  display: 'none',
                }}
                ref={hiddenFileInput}
                type='file'
                onChange={(e) => onImageChange(e, props)}
              />
            </Grid>
            <Grid container mt={2}>
              {props.values.images?.map((item) => (
                <ImageFile
                  key={item.file}
                  item={item}
                  handleDelete={(link) => handlePictureDelete(link, props)}
                />
              ))}
            </Grid>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Link to={ROUTES.SETTING_BRANCHES.main.href} replace>
                <Button variant='outlined'>Cancel</Button>
              </Link>
              <Button
                disabled={editBranchLoading || addBranchLoading}
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                type='submit'
              >
                {isInEditMode ? 'Edit' : 'Create'}
              </Button>
            </Box>
          </Grid>
        </Grid>
      )}
    </Formik>
  );
};
