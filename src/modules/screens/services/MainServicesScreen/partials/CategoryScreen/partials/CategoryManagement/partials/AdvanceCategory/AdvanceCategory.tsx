import { Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import {
  Body2,
  Body1,
} from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@flyksoft/design/hooks/importer';

const AdvanceCategory = () => {
  const navigate = useNavigate();
  const theme = useTheme();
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
          Advance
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
      <Grid container>
        <Grid item mt={3}>
          <Body1
            sx={{
              color: '#808080',
            }}
            fontSize={16}
            mb={0.5}
            fontWeight={600}
          >
            Online booking direct link
          </Body1>
          <Body2 fontSize={15} fontWeight={500}>
            http://booking.Flyksoft.com/123456?serviced=14{' '}
          </Body2>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default AdvanceCategory;