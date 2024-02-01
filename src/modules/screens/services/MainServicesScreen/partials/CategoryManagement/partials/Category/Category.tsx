import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Body1 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import { useParams } from 'react-router-dom';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { useNavigate } from 'react-router-dom';

const SideTabs = ['Details', 'Advanced'];

export const Category = () => {
  const theme = useTheme();
  let { name } = useParams();
  const navigate = useNavigate();
  const isActive = (path) => {
    return location.pathname.includes(path);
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
      <Grid item mt={2.5}>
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
          Nails
        </Body2>
      </Grid>
    </Grid>
  );
};
