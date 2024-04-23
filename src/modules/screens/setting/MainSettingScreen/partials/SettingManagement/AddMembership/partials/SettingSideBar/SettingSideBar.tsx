import { useLocation, useNavigate } from 'react-router-dom';
import useMediaQuery from '@mui/material/useMediaQuery';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { ArrowUp } from '@flyksoft/icons';
import { AwardSvg } from '@flyksoft/icons/svg/common/AwardSvg';
import { ROUTES } from '@flyksoft/routes/router';

import { SettingSideBarSection } from './partials/SettingSideBarSection';

const sideBarArray = [
  {
    Icon: <ArrowUp />,
    name: 'Product',
    // link: ROUTES.SETTING_ADD_MEMBERSHIP.main.href,
    buttonText: 'Add Membership',
  },
];
const SettingSideBar = () => {
  const matches = useMediaQuery('(min-width:900px)');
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
        <SettingSideBarSection key={index} sbEl={sbEl}></SettingSideBarSection>
      ))}
      <Body2
        ml={4.5}
        fontWeight={600}
        fontSize={16}
        mb={2}
        p={1.5}
        sx={{
          cursor: 'pointer',
          background: isActive('membership')
            ? (theme) => theme.palette.grey[100]
            : (theme) => theme.palette.background.paper,
          display: 'flex',
          alignItems: 'center',
        }}
        onClick={() => navigate(ROUTES.SETTING_MEMBERSHIP.main.href)}
      >
        <AwardSvg /> Monthly Nails
      </Body2>
      <Body2
        ml={4.5}
        fontWeight={600}
        fontSize={16}
        mb={2}
        p={1.5}
        sx={{
          cursor: 'pointer',
          background: isActive('membership')
            ? (theme) => theme.palette.grey[100]
            : (theme) => theme.palette.background.paper,
          display: 'flex',
          alignItems: 'center',
        }}
        onClick={() => navigate(ROUTES.SETTING_MEMBERSHIP.main.href)}
      >
        <AwardSvg /> Lip Flipper
      </Body2>
    </Grid>
  );
};

export default SettingSideBar;
