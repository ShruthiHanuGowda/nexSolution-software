import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { Grid } from '@flyksoft/design/components/importer';
import { AddSvg } from '@flyksoft/icons/svg/common/AddSvg';
import { ROUTES } from '@flyksoft/routes/router';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { useTheme } from '@mui/system';
import { useLocation, useNavigate } from 'react-router-dom';

export const FormTemplateSideBar = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const location = useLocation();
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
          onClick={() => navigate(ROUTES.SETTING_ADD_FORM_TEMPLATE.main.href)}
        >
          Add Form Template
        </Button>
      </Grid>
      <Grid item>
        <Body2
          fontWeight={600}
          fontSize={16}
          mb={2}
          p={1.5}
          sx={{
            cursor: 'pointer',
            background: isActive('form-template')
              ? (theme) => theme.palette.grey[100]
              : (theme) => theme.palette.background.paper,
            display: 'flex',
            alignItems: 'center',
          }}
          onClick={() => navigate('/en/setting/form-templates/survey/detail')}
        >
          Survey
        </Body2>
      </Grid>
    </SideBar>
  );
};
