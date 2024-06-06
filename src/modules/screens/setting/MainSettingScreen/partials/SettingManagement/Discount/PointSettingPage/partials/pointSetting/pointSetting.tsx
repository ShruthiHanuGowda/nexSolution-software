import { Body2, Button, InputText, Tab, Tabs } from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import ErrorTitle from '@flyksoft/modules/Components/ErrorTitle/ErrorTitle';
import { SwitchWithSubtitle } from '@flyksoft/modules/Components/SwitchWithSubtitle/SwitchWithSubtitle';
import { CustomTabPanel, a11yProps } from '@flyksoft/modules/Components/TabsPanelConfigs/TabasPanelConfigs';
import { useTheme } from '@mui/system';
import { useAddPointSetting } from 'apis/settings/Discount/pointSetting';
import { useFormik } from 'formik';
import { atom, useAtom } from 'jotai';
import { useEffect, useState } from 'react';
import { pointSettingSchema } from 'schemas';
import { IPointSetting } from 'types/Setting/Discount/PointSetting';
import { GetDiscoverTier } from './partials/getDiscountTier/getDiscoverTier';
import { GetServiceTier } from './partials/getServiceTier/getServiceTier';
export const pointSettingAtom = atom<IPointSetting>({
  description: '',
  enableUseForService: false,
  enableUseForDiscount: false,
  services: [],
  discounts: []
});

export const PointSetting = () => {
  const theme = useTheme();
  const [value, setValue] = useState(0);
  const [pointsSettingInfo, setPointSettingInfo] = useAtom(pointSettingAtom);
  const {
    addPointSetting,
    isLoading,
    isSuccess
  } = useAddPointSetting();
  const onSubmit = (values, actions) => { 
    let dataservices =  pointsSettingInfo.services.map((srv) => {
      return {
        points: srv.points,
        service: srv.service.serviceID
      }
    })
    let datadiscounts = pointsSettingInfo.discounts.map((disc) => {
      return {
        discount: disc.discount,
        points: disc.points
      }
    })
    addPointSetting({...values, services: dataservices, discounts: datadiscounts})
  }
  useEffect(() => {
    if(isSuccess){
      resetForm();
      setPointSettingInfo({
        description: '',
        enableUseForService: false,
        enableUseForDiscount: false,
        services: [],
        discounts: []
      })
      setValue(0)
    }
  },[isSuccess])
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
      description: '',
      enableUseForService: false,
      enableUseForDiscount: false,
    },
    validationSchema: pointSettingSchema,
    onSubmit,
  });

  const handleChangeTab = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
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
          Point setting
        </Body2>
      </Grid>
      <Grid mb={3} item>
        <Body2 fontWeight={600} fontSize={16} sx={{ color: '#808080' }}>
          Use points to book services or get more discounts.
        </Body2>
      </Grid>
      <Grid mb={2} item>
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
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs
          sx={{
            width: { lg: '240px', xs: '100%' },
            pt: 3,
            '.MuiTabs-indicator': {
              height: 3,
            },
            '.MuiTabs-flexContainer': {
              borderBottom: 0,
            },
          }}
          value={value}
          onChange={handleChangeTab}
          aria-label='basic tabs example'
        >
          <Tab label='Services' {...a11yProps(0)} />
          <Tab label='Discount' {...a11yProps(1)} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <Box mt={6}>
          <SwitchWithSubtitle
            checked={values.enableUseForService}
            onChange={() => {
              setFieldValue('enableUseForService', !values.enableUseForService)
            }}
            label="Use for get service"
            subtitle='Determine the points required to get the free service.'
          />
          {values.enableUseForService && <GetServiceTier />}
        </Box>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <Box mt={6}>
          <SwitchWithSubtitle
            checked={values.enableUseForDiscount}
            onChange={() => setFieldValue('enableUseForDiscount', !values.enableUseForDiscount)
            }
            label="Use for get discount"
            subtitle='Choose the amount of discount and points to be used.'
          />
          {values.enableUseForDiscount && <GetDiscoverTier />}
        </Box>
      </CustomTabPanel>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => console.log(false)}>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
          type='submit'
          disabled={isLoading}
        >
          Save
        </Button>
      </Box>
    </Grid>
    </form>
  )
}