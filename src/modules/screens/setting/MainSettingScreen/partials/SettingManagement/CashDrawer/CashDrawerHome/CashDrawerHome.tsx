import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { AddSvg } from '@flyksoft/icons/svg';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@flyksoft/routes/router';

const CashDrawerHome = () => {
  const navigate = useNavigate();

  return (
    <Grid
      container
      sx={{ backgroundColor: (theme: any) => theme.palette.grey[100], flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}
      gap={4}
    >
      <Body2 fontSize={24} fontWeight={600} >
        Manage Your Cash Drawer
      </Body2>
      <Body2 fontSize={16} fontWeight={600}>
        Add your first count of the bills and coins in the drawer to start
        using the cash drawer.
      </Body2>
      <Button
        sx={{
          borderRadius: (theme) => theme.spacing(1.5),
          p: 0.5,
          py: 1.2,
          mt: 0,
          mb: 2,
          fontSize: '14px !important',
          color: '#808080',
        }}
        variant='contained'
        size='small'
        startIcon={<AddSvg />}
        onClick={() => navigate(ROUTES.SETTING_CASH_DRAWER_TABLE.main.href)}
      >
        Add initial cash drawer
      </Button>
    </Grid>
  )
}

export default CashDrawerHome;