import { useGetAllMemberships } from 'apis/settings/membershipApis';
import { useLocation, useNavigate } from 'react-router-dom';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { ArrowUp } from '@flyksoft/icons';
import { AwardSvg } from '@flyksoft/icons/svg/common/AwardSvg';
import { ROUTES } from '@flyksoft/routes/router';

import { Skeleton } from '@mui/material';
import { SettingSideBarSection } from './partials/SettingSideBarSection';

const SettingSideBar = () => {

  const location = useLocation();
  const { memberships, isLoading } = useGetAllMemberships();
  const isActive = (path) => {
    return location.pathname.includes(path);
  };
  const navigate = useNavigate();


  const sideBarArray = [
    {
      Icon: <ArrowUp />,
      name: 'Product',
      link: ROUTES.SETTING_ADD_MEMBERSHIP.main.href,
      buttonText: 'Add Membership',
    },
  ];
  return (
    <Grid
      container
      spacing={4}
      sx={{
        background: (theme) => theme.palette.background.paper,
        border: (theme) => `2px solid ${theme.palette.grey[300]}`,
        height: 'calc(100vh - 135px)',
        borderTop: 'none',
        overflowX: 'hidden',
        overflowY: 'scroll',
        flexWrap: 'nowrap',

      }}
      mt={0}
      p={1}
      direction='column'
    >
      {sideBarArray?.map((sbEl, index) => (
        <SettingSideBarSection key={index} sbEl={sbEl}></SettingSideBarSection>
      ))}
      {
        isLoading && (<>
          <Skeleton variant='rectangular' width={'90%'} height={"60px"} sx={{ mt: 2, mx: 4, display: 'block' }} />
          <Skeleton variant='rectangular' width={'90%'} height={"60px"} sx={{ mt: 2, mx: 4, display: 'block' }} />
          <Skeleton variant='rectangular' width={'90%'} height={"60px"} sx={{ mt: 2, mx: 4, display: 'block' }} />
          <Skeleton variant='rectangular' width={'90%'} height={"60px"} sx={{ mt: 2, mx: 4, display: 'block' }} />
        </>)
      }
      {memberships?.results.map((item) => (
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
            gap: '12px',
          }}
          onClick={() =>
            navigate(`${ROUTES.SETTING_MEMBERSHIP.main.href}?id=${item.id}`)
          }
        >
          <AwardSvg /> {item.name}
        </Body2>
      ))}
    </Grid>
  );
};

export default SettingSideBar;
