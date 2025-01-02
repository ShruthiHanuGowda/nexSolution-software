import { Grid } from '@flyksoft/design/components/importer';
import { BusinessSetupSideBar } from '../BusinessSetupSideBar/BusinessSetupSideBar';
import useIsSmallScreen from './../../../../useIsSmallScreen';
import { ExpensesContent } from './ExpensesContent';

const Expenses = () => {
  const isSmallScreen = useIsSmallScreen();

  return (
    <>
      <Grid
        container
        sx={{
          border: (theme) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme) => theme.spacing(4.5),
          boxShadow: (theme) => theme.shadows[11],
          backgroundColor: (theme) => theme.palette.grey[100],
          overflow: 'hidden',
          mr: { lg: 3, xs: 2 },
          ml: { lg: 3, xs: 2 },
          width: 'auto',
          justifyContent: {
            xs: 'center',
            lg: 'start',
          },
        }}
      >
        <Grid item xl={2.5} lg={3} md={3}>
          <BusinessSetupSideBar isSmallScreen={isSmallScreen} />
        </Grid>
        {!isSmallScreen && (
          <ExpensesContent isSmallScreen={isSmallScreen} />
        )}
      </Grid>
    </>
  );
};

export default Expenses;