import { SideBarSections } from '@flyksoft/modules/screens/services/MainServicesScreen/partials/ServiceSideBar/partials/SideBarSections/SideBarSections';
import { ArrowUp, AddProduct } from '@flyksoft/icons';
import { Grid } from '@flyksoft/design/components/importer';
const sideBarArray = [
  {
    Icon: <ArrowUp />,
    name: 'Product',
    link: 'add-product',
    buttonText: 'Add Product',
  },
];
const ProductSideBar = () => {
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
      {sideBarArray?.map((sbEl, index) => (
        <SideBarSections key={index} sbEl={sbEl}></SideBarSections>
      ))}
    </Grid>
  );
};

export default ProductSideBar;
