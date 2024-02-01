import { Grid, Box } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { useParams } from 'react-router';
import { useNavigate } from 'react-router-dom';

export const EditCategory = () => {
  const theme = useTheme();
  const { name } = useParams();
  const navigate = useNavigate();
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
        marginLeft: '40px',
        marginTop: '40px',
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
          p={2}
          mb={2}
        >
          Details
        </Body2>
      </Grid>
      <Grid item ml={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Category Name
        </Body2>
        <InputText size='small' placeholder={`${name}`} />
      </Grid>
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => navigate(-1)}>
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
