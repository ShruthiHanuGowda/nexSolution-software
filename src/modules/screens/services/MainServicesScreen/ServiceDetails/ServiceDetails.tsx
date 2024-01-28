import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { MenuMeatballs } from '@flyksoft/icons/svg/common/MenuMeatballs';
import { useTheme } from '@mui/system';
import { useParams } from 'react-router-dom';
import { Divider } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';

export const ServiceDetails = () => {
  const theme = useTheme();
  let { name } = useParams();

  return (
    <Grid container p={5} direction='column'>
      <Grid container justifyContent='space-between'>
        <Body2>Skin Care</Body2>
        <MenuMeatballs />
      </Grid>
      <Grid mt={1}>
        <Body1 fontSize={20} fontWeight={600}>
          {name}
        </Body1>
      </Grid>
      <Grid mt={3}>
        <Divider />
      </Grid>
      <Grid container direction='row' mt={4}>
        <Grid lg={4} container direction='column'>
          <Grid item mb={5}>
            <Body2 fontWeight={600}>Details</Body2>
          </Grid>
          <Grid item mb={5}>
            <Body2>Employee</Body2>
          </Grid>
          <Grid item mb={5}>
            <Body2>Resources</Body2>
          </Grid>
          <Grid item mb={5}>
            <Body2>Customizations</Body2>
          </Grid>
          <Grid item mb={5}>
            <Body2>Online Booking</Body2>
          </Grid>
        </Grid>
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
          }}
          direction='column'
        >
          <Grid container justifyContent='space-between' alignItems='center'>
            <Body2>Details</Body2>
            <Button
              sx={{
                borderRadius: (theme) => theme.spacing(1.5),
                backgroundColor: (theme: any) => theme.palette.background.paper,
                border: (theme: any) => `1px solid ${theme.palette.grey[400]} !important`,
                color: 'black !important',
                p: 1,
                py: 1,
                pl: 2,
                pr: 2,
                fontSize: '16px !important',
              }}
              variant='outlined'
              size='small'
              startIcon={<EditSvg />}
              onClick={() => console.log('hello')}
            >
              Edit
            </Button>
          </Grid>
          <Grid item mt={2.5}>
            <Body1
              sx={{
                color: (theme) => theme.palette.grey[600],
              }}
              fontSize={16}
              mb={0.5}
            >
              Service ID
            </Body1>
            <Body2 fontSize={15} fontWeight={500}>
              1234
            </Body2>
          </Grid>
          <Grid item mt={3}>
            <Body1
              sx={{
                color: (theme) => theme.palette.grey[600],
              }}
              fontSize={16}
              mb={0.5}
            >
              Service Name
            </Body1>
            <Body2
              sx={{
                color: (theme) => theme.palette.grey[600],
              }}
              fontSize={15}
              fontWeight={500}
            >
              Facial Treatment
            </Body2>
          </Grid>
          <Grid item mt={3}>
            <Body1
              sx={{
                color: (theme) => theme.palette.grey[600],
              }}
              fontSize={16}
              mb={0.5}
            >
              Category Name
            </Body1>
            <Body2 fontSize={15} fontWeight={500}>
              Skin Care
            </Body2>
          </Grid>
          <Grid item mt={3}>
            <Body1
              sx={{
                color: (theme) => theme.palette.grey[600],
              }}
              fontSize={16}
              mb={0.5}
            >
              Duration
            </Body1>
            <Body2 fontSize={15} fontWeight={500}>
              30 min
            </Body2>
          </Grid>
          <Grid item mt={3}>
            <Body1
              sx={{
                color: (theme) => theme.palette.grey[600],
              }}
              fontSize={16}
              mb={0.5}
            >
              Price
            </Body1>
            <Body2 fontSize={15} fontWeight={500}>
              AED 35.00
            </Body2>
          </Grid>
          <Grid item mt={3}>
            <Body1
              sx={{
                color: (theme) => theme.palette.grey[600],
              }}
              fontSize={16}
              mb={0.5}
            >
              Vat
            </Body1>
            <Body2 fontSize={15} fontWeight={500}>
              5%
            </Body2>
          </Grid>
          <Grid item mt={3}>
            <Body1
              sx={{
                color: (theme) => theme.palette.grey[600],
              }}
              fontSize={16}
              mb={0.5}
            >
              Points Need
            </Body1>
            <Body2 fontSize={15} fontWeight={500}>
              15
            </Body2>
          </Grid>
        </Grid>
      </Grid>
    </Grid>
  );
};
