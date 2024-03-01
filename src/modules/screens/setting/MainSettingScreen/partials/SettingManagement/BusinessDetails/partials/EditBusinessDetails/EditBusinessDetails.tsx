import { useState } from 'react';
import { Grid, Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import {
  InputText,
  Select,
  MenuItem,
  Button,
} from '@flyksoft/design/components';
import { ROUTES } from '@flyksoft/routes/router';
import { useTheme } from '@mui/system';

export const EditBusinessDetails = (props: any) => {
  const theme = useTheme();

  const [businessName, setBusinessName] = useState('');
  const [businessEmail, setBusinessEmail] = useState('');
  const [website, setWebsite] = useState('');
  const [country, setCountry] = useState('');
  const [currency, setCurrecy] = useState('');
  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '550px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
      mt={4}
      mb={20}
    >
      <Grid container justifyContent='space-between' alignItems='center'>
        <Body2 fontWeight={600} fontSize={20}>
          Details
        </Body2>
      </Grid>
      <Grid item mt={3}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Service Name
        </Body2>
        <InputText
          value={businessName}
          onChange={(e) => setBusinessName(e.target.value)}
          size='small'
          placeholder='flyksoft'
        />
      </Grid>
      <Grid item mt={3}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Business Email
        </Body2>
        <InputText
          value={businessEmail}
          onChange={(e) => setBusinessEmail(e.target.value)}
          size='small'
          placeholder='mohammadib2024@gmail.com'
        />
      </Grid>
      <Grid item mt={3}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Website
        </Body2>
        <InputText
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
          size='small'
          placeholder='www.test.com'
        />
      </Grid>
      <Grid item mt={3}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Country
        </Body2>
        <Select
          onChange={(value) => {
            setCountry(value);
          }}
          defaultValue='United Arab Emirates'
          fullWidth
        >
          {[
            { value: 'United Arab Emirates', lable: 'United Arab Emirates' },
            { value: 'United States', lable: 'United States' },
            { value: 'United Kingdom', lable: 'United Kingdom' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
      </Grid>
      <Grid item mt={3}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Currency
        </Body2>
        <Select
          onChange={(value) => {
            setCurrecy(value);
          }}
          defaultValue='AED'
          fullWidth
        >
          {[
            { value: 'AED', lable: 'AED' },
            { value: 'USD', lable: 'USD' },
            { value: 'POND', lable: 'POND' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => props.setEditMode(false)}>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
        >
          Create
        </Button>
      </Box>
    </Grid>
  );
};
