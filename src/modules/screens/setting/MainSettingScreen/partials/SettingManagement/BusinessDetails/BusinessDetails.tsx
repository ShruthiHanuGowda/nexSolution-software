
import { Grid } from '@flyksoft/design/components/importer';
import { BusinessSetupSideBar } from '../BusinessSetupSideBar/BusinessSetupSideBar';
import useIsSmallScreen from './../../../../useIsSmallScreen';
import { BusinessDetailsContent } from './BusinessDetailsContent';

const BusinessDetails = () => {
  const isSmallScreen = useIsSmallScreen();
  return (
    <>
      <Grid
        container
        sx={{
          border: (theme: any) => `2px solid ${theme.palette.grey[300]}`,
          borderRadius: (theme: any) => theme.spacing(4.5),
          boxShadow: (theme: any) => theme.shadows[11],
          backgroundColor: (theme: any) => theme.palette.grey[100],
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
        {/* {matches && ( */}
        <Grid item xl={2.5} lg={3} md={3} >
          <BusinessSetupSideBar isSmallScreen={isSmallScreen} />
        </Grid>
        {!isSmallScreen && (
          <BusinessDetailsContent isSmallScreen={isSmallScreen} />
        )}
      </Grid>
    </>
  );
};

export default BusinessDetails;