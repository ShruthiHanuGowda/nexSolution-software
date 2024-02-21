import { ProductSideBarSection } from './partials/ProductSideBarSection';
import { ArrowUp } from '@flyksoft/icons';
import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useNavigate, useLocation } from 'react-router-dom';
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
  const location = useLocation();
  const isActive = (path) => {
    return location.pathname.includes(path);
  };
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
        overFlow: 'hidden',
      }}
      mt={0}
      p={1}
      direction='column'
    >
      {sideBarArray?.map((sbEl, index) => (
        <ProductSideBarSection key={index} sbEl={sbEl}></ProductSideBarSection>
      ))}
      <Body2
        ml={4.5}
        fontWeight={600}
        fontSize={16}
        mb={2}
        p={1.5}
        sx={{
          cursor: 'pointer',
          background: isActive('products')
            ? (theme) => theme.palette.grey[100]
            : (theme) => theme.palette.background.paper,
        }}
        onClick={() => navigate(ROUTES.PRODUCT_PRODUCTS.main.href)}
      >
        Products
      </Body2>
      <Body2
        ml={4.5}
        fontWeight={600}
        fontSize={16}
        mb={2}
        p={1.5}
        sx={{
          cursor: 'pointer',
          background: isActive('purchase-order')
            ? (theme) => theme.palette.grey[100]
            : (theme) => theme.palette.background.paper,
        }}
        onClick={() => navigate(ROUTES.PRODUCT_PURCHASE_ORDER.main.href)}
      >
        Purchase Orders
      </Body2>
    </Grid>
  );
};

export default ProductSideBar;
