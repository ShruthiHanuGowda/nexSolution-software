import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { Divider } from '@flyksoft/design/components/importer';
import {
  Body2,
  Body1,
  Select,
  MenuItem,
  Button,
  Box,
} from '@flyksoft/design/components';
import { useNavigate } from 'react-router-dom';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { MuiTelInput } from 'mui-tel-input';

export const AddProductVendor = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  return (
    <Grid
      container
      m={5}
      mr={25}
      p={2}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '600px',
      }}
      direction='column'
    >
      <Grid item>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
            fontSize: '20px',
          }}
          mb={2}
        >
          New Product
        </Body2>
        <Grid item mb={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={2}
          >
            First Name
          </Body2>
          <InputText size='small' placeholder='Enter first name' />
        </Grid>
        <Grid item mb={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={2}
          >
            Last Name
          </Body2>
          <InputText size='small' placeholder='Enter last name' />
        </Grid>{' '}
        <Grid item mb={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={2}
          >
            Email
          </Body2>
          <InputText size='small' placeholder='Enter your email' />
        </Grid>{' '}
        <Grid item mb={2}>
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
            label='phone Number'
          />
        </Grid>
        <Grid item mb={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={2}
          >
            Address
          </Body2>
          <InputText
            size='medium'
            rows={2}
            multiline
            placeholder='Enter your address'
          />
        </Grid>{' '}
        <Grid item mb={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={2}
          >
            Website (Optional)
          </Body2>
          <InputText size='small' placeholder='www.example.com' />
        </Grid>
        <Grid item mb={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={2}
          >
            Vat No. (Optional)
          </Body2>
          <InputText size='small' placeholder='Enter the vat number' />
        </Grid>
      </Grid>
      <Box mt={6} sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => navigate(-1)}>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
          onClick={() => navigate(-1)}
        >
          Create
        </Button>
      </Box>
    </Grid>
  );
};
