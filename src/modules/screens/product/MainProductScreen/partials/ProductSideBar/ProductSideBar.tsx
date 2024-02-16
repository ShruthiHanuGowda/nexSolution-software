import { SideBarSections } from '@flyksoft/modules/screens/services/MainServicesScreen/partials/ServiceSideBar/partials/SideBarSections/SideBarSections';
import { ArrowUp } from '@flyksoft/icons';
import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { Box } from '@flyksoft/design/components/importer';
import { useNavigate } from 'react-router-dom';
import { ROUTES } from '@flyksoft/routes/router';
const sideBarArray = [
  {
    Icon: <ArrowUp />,
    name: 'Product',
    link: 'add-product',
    buttonText: 'Add Product',
  },
];
const ProductSideBar = () => {
  const navigate = useNavigate();
  return (
    <Grid
      container
      spacing={4}
      sx={{
        background: (theme) => theme.palette.background.paper,
        border: (theme) => `2px solid ${theme.palette.grey[300]}`,
        height: '100%',
        borderTop: 'none',
      }}
      mt={0}
      p={1}
      direction='column'
    >
      <Body2 ml={4.5} mt={2} fontSize={16} fontWeight={600}>
        Products
      </Body2>
      {sideBarArray?.map((sbEl, index) => (
        <SideBarSections key={index} sbEl={sbEl}></SideBarSections>
      ))}
      <Body2 ml={4.5} fontWeight={600} fontSize={16}>
        Purchase Orders
      </Body2>
      <Box
        ml={4.5}
        mt={4}
        display='flex'
        sx={{ mt: 4 }}
        mb={2}
        flexDirection='row'
      >
        <AddSquare
          style={{ cursor: 'pointer', width: 20, height: 20 }}
          onClick={() => navigate(ROUTES.PRODUCT_NEW_PURCHASE.main.href)}
        />{' '}
        <Body2
          alignItems='center'
          justifyContent='center'
          display='flex'
          sx={{
            ml: 1,
            color: (theme: any) => theme.palette.primary.main,
            cursor: 'pointer',
          }}
          onClick={() => navigate(ROUTES.PRODUCT_NEW_PURCHASE.main.href)}
        >
          Add purchase order
        </Body2>
      </Box>
    </Grid>
  );
};

export default ProductSideBar;
