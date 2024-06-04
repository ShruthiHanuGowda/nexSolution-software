import { Body2, Button, InputText, Tab, Tabs } from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { SwitchWithSubtitle } from '@flyksoft/modules/Components/SwitchWithSubtitle/SwitchWithSubtitle';
import { useTheme } from '@mui/system';
import { useFormik } from 'formik';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { pointSettingSchema } from 'schemas';
import { GetDiscoverTier } from './partials/getDiscountTier/getDiscoverTier';
import { GetServiceTier } from './partials/getServiceTier/getServiceTier';

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}
function CustomTabPanel(props: TabPanelProps) {
  const { children, value, index, ...other } = props;
  return (
    <div
      role='tabpanel'
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <>{children}</>}
    </div>
  );
}
function a11yProps(index: number) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export const PointSetting = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [value, setValue] = useState(0);
  const [getService, setGetService] = useState(false);
  const [getDiscount, setGetDiscount] = useState(false);
  const onSubmit = () => {

  }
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
    },
    validationSchema: pointSettingSchema,
    onSubmit,
  });
  const handleChangeTab = (_event: React.SyntheticEvent, newValue: number) => {
    setValue(newValue);
  };
  return (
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
          onChange={(e) => console.log(e.target.value)}
          size='small'
          placeholder='Enter the description'
        />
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
          <Tab label='Products' {...a11yProps(1)} />
        </Tabs>
      </Box>
      <CustomTabPanel value={value} index={0}>
        <Box mt={6}>
          <SwitchWithSubtitle
            checked={getService}
            onChange={() => setGetService(!getService)}
            label="Use for get service"
            subtitle='Determine the points required to get the free service.'
          />
          {getService && <GetServiceTier />}
        </Box>
      </CustomTabPanel>
      <CustomTabPanel value={value} index={1}>
        <SwitchWithSubtitle
          checked={getDiscount}
          onChange={() => setGetDiscount(!getDiscount)}
          label="Use for get discount"
          subtitle='Choose the amount of discount and points to be used.'
        />
        <GetDiscoverTier />
      </CustomTabPanel>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => console.log(false)}>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
          onClick={() => console.log('sdf')}
        >
          Save
        </Button>
      </Box>
    </Grid>
  )
}