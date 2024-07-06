import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { ArrowUp } from '@flyksoft/icons';
import { ROUTES } from '@flyksoft/routes/router';

import { ProductSideBarSection } from './partials/ProductSideBarSection';

const ProductSideBar = () => {
  const location = useLocation();
  const { t } = useTranslation();

  const isActive = (path) => {
    return location.pathname.includes(path);
  };

  const sideBarArray = [
    {
      Icon: <ArrowUp />,
      name: 'Product',
      link: 'add-product',
      buttonText: t('Add Product'),
    },
  ];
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
        fontWeight={500}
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
        {t('Products')}
      </Body2>
      <Body2
        ml={4.5}
        fontWeight={500}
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
        {t('Purchase Orders')}
      </Body2>
    </Grid>
  );
};

export default ProductSideBar;
