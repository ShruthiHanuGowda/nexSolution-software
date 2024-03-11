import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { Grid } from '@flyksoft/design/components/importer';
import { AddSvg } from '@flyksoft/icons/svg/common/AddSvg';
import { ROUTES } from '@flyksoft/routes/router';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import { useLocation, useNavigate } from 'react-router-dom';
import { AddProduct } from '@flyksoft/icons/svg';
import { SideBarSectionSub } from './partials/SideBarSectionSub/SideBarSectionSub';

export const ResourcesSideBar = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const location = useLocation();
  const isActive = (path) => {
    return location.pathname.includes(path);
  };
  const sideBarItems = [
    {
      id: 1,
      name: 'Room',
      icon: <AddProduct />,
      href: '/en/setting/resources/screen/room/details',
      subs: [
        {
          id: 2,
          name: 'vip1',
          href: ROUTES.SETTING_RESOURCES_HOME.main.href,
        },
        {
          id: 3,
          name: 'vip2',
          href: ROUTES.SETTING_RESOURCES_HOME.main.href,
        },
      ],
    },
    {
      id: 4,
      name: 'House',
      icon: <AddProduct />,
      href: '/en/setting/resources/screen/house/details',
    },
  ];

  return (
    <SideBar lean={true}>
      <Grid container mt={2} direction='column' p={1}>
        <Button
          sx={{
            borderRadius: (theme) => theme.spacing(1.5),
            p: 0.5,
            py: 1.2,
            mt: 0,
            mb: 2,
            fontSize: '14px !important',
          }}
          variant='contained'
          size='small'
          fullWidth
          startIcon={<AddSvg />}
          onClick={() => navigate(ROUTES.SETTING_RESOURCES_ADD_EDIT.main.href)}
        >
          Add Resource
        </Button>
      </Grid>
      {sideBarItems?.map((resource) => (
        <SideBarSectionSub
          key={resource.name}
          resource={resource}
        ></SideBarSectionSub>
      ))}
    </SideBar>
  );
};
