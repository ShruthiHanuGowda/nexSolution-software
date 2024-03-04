import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { Grid } from '@flyksoft/design/components/importer';
import { useNavigate } from 'react-router-dom';
import { AddSvg } from '@flyksoft/icons/svg/common/AddSvg';
import { ROUTES } from '@flyksoft/routes/router';

export const FormTemplateSideBar = () => {
  const navigate = useNavigate();
  return (
    <SideBar>
      <Grid container mt={2} direction='column'>
        <Button
          sx={{
            borderRadius: (theme) => theme.spacing(1.5),
            p: 0.5,
            py: 1.2,
            mt: 0,
            mb: 3,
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
    </SideBar>
  );
};
