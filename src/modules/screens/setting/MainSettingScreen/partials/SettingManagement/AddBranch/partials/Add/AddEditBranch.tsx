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
import { useVerifyEmail, useVerifyMobile } from 'apis/settings/branchApis';
import {
  useAddBranch,
  useEditBranch,
  useGetBranchID,
} from 'apis/settings/Business/branch';
import { Formik, FormikProps } from 'formik';
import { joinPhonePrefixAndNumber } from 'helpers/phone';
import { MuiTelInput } from 'mui-tel-input';
import { useEffect, useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { branchUploadSchema } from 'schemas';
import { DEFAULT_BRANCH, TBranch } from 'types/business';

import { Body2, Box, Button, MenuItem } from '@flyksoft/design/components';
import FormikInputText from '@flyksoft/design/components/formik/FormikInputText';
import FormikSelect from '@flyksoft/design/components/formik/FormikSelect';
import UploadImages from '@flyksoft/design/components/formik/UploadImages';
import { Grid } from '@flyksoft/design/components/importer';
import { ROUTES } from '@flyksoft/routes/router';


import FormikSwitch from '@flyksoft/design/components/formik/FormikToggleButton';
import MapComponent from '../../../../../../../../Components/Share/MapComponent';

export const AddEditBranch = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const [mobileVerificationSent, setMobileVerificationSent] = useState(false);
  const [emailVerificationSent, setEmailVerificationSent] = useState(false);
  const [activeTimer, setActiveTimer] = useState(false);
  const { requestMobileVerifyCode } =
    useVerifyMobile();
  const { requestEmailVerifyCode } =
    useVerifyEmail();
  const [searchParams] = useSearchParams();
  const { addBranch, isLoading: addBranchLoading } = useAddBranch();
  const { editBranch, isLoading: editBranchLoading } = useEditBranch();
  const isInEditMode = !!searchParams.get('id');
  const { branch } = useGetBranchID(searchParams.get('id') as string);
  const { t } = useTranslation();

  const [timer, setTimer] = useState<number>(120);
  const [checkInterval, setCheckInterval] = useState<any | null>(null);
  const handleSendMobileCode = async (formik: FormikProps<TBranch>) => {
    try {
      await requestMobileVerifyCode(formik.values.phone!);
      setMobileVerificationSent(true);
      setActiveTimer(true);
    } catch (e) {

    }
  };
  const handleSendEmailCode = async (formik: FormikProps<TBranch>) => {
    try {
      await requestEmailVerifyCode(formik.values.email);
      setEmailVerificationSent(true);
      setActiveTimer(true);
    } catch (e) {

    }
  };

  useEffect(() => {
    if (activeTimer) {

      if (emailVerificationSent) {

        if (!checkInterval) {

          const interval = setInterval(() => {

            setTimer((prevProgress) => prevProgress - 1);

          }, 1000);
          setCheckInterval(interval);
        }

      }


      if (mobileVerificationSent) {
        if (!checkInterval) {

          const interval = setInterval(() => {

            setTimer((prevProgress) => prevProgress - 1);

          }, 1000);
          setCheckInterval(interval);
        }

      }
    }

  }, [mobileVerificationSent, emailVerificationSent]);

  useEffect(() => {
    if (timer <= 0) {
      setActiveTimer(false);
      setEmailVerificationSent(false);
      setTimer(120);
    };
  }, [timer]);

  function convertSecondsToTime(seconds: number) {

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;

    const paddedSeconds = remainingSeconds.toString().padStart(2, '0');

    return `${minutes}:${paddedSeconds}`;
  }

  const containerStyles = useMemo(
    () =>
      ({
        m: { sm: 2, md: 2, lg: 5 },
        mr: { sm: 0, md: 0, lg: 15 },
        ml: { xl: 5, lg: 5 },
        p: 2,
        sx: {
          borderRadius: (theme: Theme) => theme.spacing(2.5),
          border: (theme: Theme) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme: Theme) => theme.palette.background.paper,
          width: isInEditMode ? 'auto' : '600px',
          [theme.breakpoints.down('sm')]: {
            width: isInEditMode ? 'auto' : '600px', // Adjust as needed for screens under 800px
          },
        },

      }) as GridProps<'form'>,
    [isInEditMode]
  );

  return (
    <Formik<TBranch>
      initialValues={branch || DEFAULT_BRANCH}
      validationSchema={branchUploadSchema}

      onSubmit={async (values, actions) => {
        const { profile, images, id, ...newValues } = values;
        const newImages = images?.map((x) => x.file);
        const newProfile = profile?.file;
        // console.log('ccc', isInEditMode, id);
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
      {(props) => {
        if (props.errors) {
          console.log(props.errors);
        }

        return (
          <Grid
            component='form'
            container
            {...containerStyles}
            direction='column'
            onSubmit={props.handleSubmit}
          >
            <Grid item mb={3} lg={isInEditMode ? 8 : 0}>
              <Body2
                component="div"
                sx={{
                  color: (theme) => theme.palette.text.primary,
                  fontWeight: 600,
                  fontSize: '20px',
                }}
                mb={4}
                mt={2}
              >
                {isInEditMode ? t('Edit Branch') : t('New Branch')}
              </Body2>
              <Grid item mb={2}>
                <Body2
                  component="div"
                  sx={{
                    color: (theme) => theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  {t('Branch Name')}
                </Body2>
                <FormikInputText
                  required
                  name='name'
                  placeholder={t('Beautiful Minds Salon')}
                />
              </Grid>
              <Grid item mb={2}>
                <Body2
                  component="div"
                  sx={{
                    color: (theme) => theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  {t('Address')}
                </Body2>
                <FormikInputText required name='address' placeholder={t('Address')} />
              </Grid>
              <Grid item mb={2}>
                <Body2
                  component="div"
                  sx={{
                    color: (theme) => theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  {t('City')}
                </Body2>
                <FormikInputText required name='city' placeholder={t('City')} />
              </Grid>
              <Grid item mb={2}>
                <Grid container sx={{ justifyContent: 'space-between' }}>
                  <Grid item lg={5}>
                    <Body2
                      component="div"
                      sx={{
                        color: (theme) => theme.palette.text.primary,
                        fontWeight: 600,
                        fontSize: 13,
                      }}
                      mb={1}
                    >
                      {t('State')}
                    </Body2>
                    <FormikInputText required name='state' placeholder={t('State')} />
                  </Grid>
                  <Grid item lg={5}>
                    <Body2
                      component="div"
                      sx={{
                        color: (theme) => theme.palette.text.primary,
                        fontWeight: 600,
                        fontSize: 13,
                      }}
                      mb={1}
                    >
                      {t('Zip Code')}
                    </Body2>
                    <FormikInputText required name='zipcode' placeholder={t('Zip Code')} />
                  </Grid>
                </Grid>
              </Grid>
              <Grid item mb={2}>
                <Body2
                  component="div"
                  sx={{
                    color: (theme) => theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  {t('Branch Type')}
                </Body2>

                <FormikSelect
                  required
                  name='tags'
                  multiple
                  placeholder={t('Select Category')}
                >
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
                  component="div"
                  sx={{
                    color: (theme) => theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  {t('Gender')}
                </Body2>
                <FormikSelect required name='gender' fullWidth placeholder='Select gender'>
                  {[
                    { value: 'female', lable: t('For Female') },
                    { value: 'male', lable: t('For Male') },
                    { value: 'unisex', lable: t('Unisex') },
                  ].map((i) => (
                    <MenuItem key={i.value} value={i.value}>{i.lable}</MenuItem>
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
                  component="div"
                  sx={{
                    color: (theme) => theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  {t('Description')}
                </Body2>
                <FormikInputText
                  required
                  name='description'
                  placeholder={t('Enter description')}
                />
              </Grid>
              <Grid item mt={4} mb={4}>
                <Body2 component="div" fontSize={16} fontWeight={600}>
                  {t('Contact Details')}
                </Body2>
              </Grid>
              <Grid item mb={3}>
                <Body2
                  component="div"
                  sx={{
                    color: (theme) => theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  {t('Email')}
                </Body2>
                <FormikInputText
                  required
                  name='email'
                  placeholder='mohammadib2024@gmail.com'
                />
              </Grid>
              <Grid item mb={3}>
                <Body2
                  component="div"
                  sx={{
                    color: (theme) => theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                  mb={1}
                >
                  {t('Phone Number')}
                </Body2>
                <MuiTelInput
                  required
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
              <Grid item mb={4} mt={4}>
                <Body2 component="div" fontSize={16} fontWeight={600}>
                  {t('Tax')}
                </Body2>
              </Grid>
              <Grid item mb={2}>
                <RadioGroup  {...props.getFieldProps('vatType')} name='vatType'>
                  <FormControlLabel
                    control={<Radio />}
                    value='including'
                    label={t('Including')}
                  />
                  <FormControlLabel
                    value='excluding'
                    control={<Radio />}
                    label={t('Excluding')}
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

              <Grid item mb={2}>
                <FormikSwitch name='hideInSalonsList' label={t('Hide in salons list')} />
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
                    <Body2 fontSize={16} fontWeight={600} component="div">
                      {t('Verification')}
                    </Body2>
                  </Grid>
                  {props.values.email && (
                    <Grid item mb={2}>
                      <Body2
                        component="div"
                        sx={{
                          color: (theme) => theme.palette.text.primary,
                          fontWeight: 600,
                          fontSize: 13,
                        }}
                        mb={1}
                      >
                        {t('Enter the 6-digit code we sent to')}{' '}
                        <b>{props.values.email}</b>
                      </Body2>
                      <FormikInputText

                        name='emailCode'
                        placeholder={t('Verification code')}
                      />
                      <Box
                        component='button'
                        type='button'
                        onClick={() =>
                          emailVerificationSent
                            ? undefined
                            : handleSendEmailCode(props)
                        }
                        disabled={activeTimer}
                        sx={{ all: 'unset', cursor: 'pointer' }}
                      >
                        <Body2 component="div" fontSize={14} fontWeight={500} sx={{ color: activeTimer ? '#7c7c7c' : '#5546A0', cursor: activeTimer ? 'default' : 'pointer' }}>
                          {activeTimer
                            ? convertSecondsToTime(timer)
                            : t('Send a new code')}
                        </Body2>
                      </Box>
                    </Grid>
                  )}
                  {props.values.phone?.number && (
                    <Grid item mb={2}>
                      <Body2
                        component="div"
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
                        placeholder={t('Verification code')}
                      />
                      <Box
                        component='button'
                        type='button'
                        onClick={() =>
                          mobileVerificationSent
                            ? undefined
                            : handleSendMobileCode(props)
                        }
                        disabled={activeTimer}
                        sx={{ all: 'unset', cursor: 'pointer' }}
                      >
                        <Body2 component="div" fontSize={14} fontWeight={500} sx={{ color: activeTimer ? '#7c7c7c' : '#5546A0', cursor: activeTimer ? 'default' : 'pointer' }}>
                          {activeTimer
                            ? convertSecondsToTime(timer)
                            : t('Send a new code')}
                        </Body2>
                      </Box>
                    </Grid>
                  )}
                </>
              )}
              <Grid item>
                <Body2 fontSize={16} fontWeight={600}>
                  {t('Photos')}
                </Body2>
              </Grid>
              <UploadImages name='images' multiple />

              <Grid item>
                <Body2 fontSize={16} fontWeight={600}>
                  {t('Profile')}
                </Body2>
              </Grid>
              <UploadImages name='profile' title='Upload image' />

              <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
                <Link to={ROUTES.SETTING_BRANCHES.main.href} replace>
                  <Button variant='outlined'>{t('Cancel')}</Button>
                </Link>
                <Button
                  loading={editBranchLoading || addBranchLoading}
                  sx={{ px: 4 }}
                  variant='contained'
                  type='submit'
                >
                  {isInEditMode ? t('Save') : t('Create')}
                </Button>
              </Box>
            </Grid>
          </Grid>
        )
      }
      }
    </Formik>
  );
};
