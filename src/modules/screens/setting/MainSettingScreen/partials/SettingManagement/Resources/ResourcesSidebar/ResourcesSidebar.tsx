import { Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { AddSvg } from '@flyksoft/icons/svg/common/AddSvg';
import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import { ROUTES } from '@flyksoft/routes/router';
import { Skeleton } from '@mui/material';
import { useTheme } from '@mui/system';
import { useGetResources } from 'apis/settings/Resources/Resources';
import { useLocation, useNavigate } from 'react-router-dom';
import { SideBarSectionSub } from './partials/SideBarSectionSub/SideBarSectionSub';

export const ResourcesSideBar = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const location = useLocation();
  const { data: resources, isLoading, isSuccess } = useGetResources();
  console.log('resources**: ', resources)
  const isActive = (path) => {
    return location.pathname.includes(path);
  };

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
          onClick={() => navigate(ROUTES.SETTING_RESOURCES_ADD.main.href)}
        >
          Add Resource
        </Button>
      </Grid>
      {
        isLoading ? <Skeleton /> :
          resources?.results?.map((resource) => (
            <SideBarSectionSub
              key={resource.name}
              resource={resource}
            ></SideBarSectionSub>
          ))}
    </SideBar>
  );
};
