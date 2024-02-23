import { ArrowUp } from '@flyksoft/icons';
import { Grid } from '@flyksoft/design/components/importer';
import { useLocation } from 'react-router-dom';
import { SettingSideBarSection } from './partials/SettingSideBarSection';

const sideBarArray = [
  {
    Icon: <ArrowUp />,
    name: 'Product',
    link: 'add-membership',
    buttonText: 'Add Membership',
  },
];
const SettingSideBar = () => {
  const location = useLocation();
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
        <SettingSideBarSection key={index} sbEl={sbEl}></SettingSideBarSection>
      ))}
    </Grid>
  );
};

export default SettingSideBar;
