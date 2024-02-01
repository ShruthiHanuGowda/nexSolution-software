import {
  Body1,
  Body2,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { useNavigate } from 'react-router-dom';


export const ServiceDetails = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const categoryData = [
    { title: 'Service ID', description: '1234' },
    { title: 'Service Name', description: 'Facial Treatment' },
    { title: 'Category Name', description: 'Skin Care' },
    { title: 'Duration', description: '30 min' },
    { title: 'Price', description: 'AED 35.00' },
    { title: 'Vat', description: '5 %' },
    { title: 'Points Need', description: '15' },
  ];
  return (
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
        <Body2 fontWeight={600} fontSize={20}>
          Details
        </Body2>
        <Button
          sx={{
            borderRadius: (theme) => theme.spacing(1.5),
            backgroundColor: (theme: any) => theme.palette.background.paper,
            border: (theme: any) =>
              `1px solid ${theme.palette.grey[400]} !important`,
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
          onClick={() => navigate('edit')}
        >
          Edit
        </Button>

      </Grid>
      {categoryData.map((data) => (
        <Grid item mt={2.5}>
          <Body1
            sx={{
              color: "#808080",
            }}
            fontWeight={600}
            fontSize={16}
            mb={0.5}
          >
            {data.title}
          </Body1>
          <Body2 fontSize={15} fontWeight={500}>
            {data.description}
          </Body2>
        </Grid>
      ))}
    </Grid>
  );
};
