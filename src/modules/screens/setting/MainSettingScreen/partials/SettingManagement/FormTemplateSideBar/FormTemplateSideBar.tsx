import { AppContext } from '@flyksoft/app/App';
import { Body2 } from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { AddSvg } from '@flyksoft/icons/svg/common/AddSvg';
import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import { ROUTES } from '@flyksoft/routes/router';
import useHttp from 'hooks/useHttp';
import { useContext, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export const FormTemplateSideBar = () => {
  const { createdVal, setCreatedVal, resultFormData, formListId, setFormListId, displayFormList, setDisplayFormList, displayformDetails, setDisplayformDetails, isFormVisible, setFormVisible }: any = useContext(AppContext);
  const navigate = useNavigate();
  const { sendRequest } = useHttp()
  const location = useLocation();

  useEffect(() => {
    sendRequest({ url: '/forms' }, onSuccessForms)
  }, []);

  const isActive = (path: string) => {
    return location.pathname.includes(path);
  };


  const onSuccessForms = (res) => {
    setDisplayFormList(res.results);
    const arrayList = res.results;
    const lastObject = arrayList[arrayList.length - 1]
    const lastId = lastObject._id;
    setCreatedVal(lastId)
  }

  const handleClick = async (id: string) => {
    sendRequest({ url: `/form/${id}/details` }, (res) => onSuccessDetail(res, id))
  };

  const onSuccessDetail = (res, id) => {
    setDisplayformDetails(res);
    setFormListId(id);
    navigate(`/en/setting/form-templates/${id}/detail`, {
      state: {
        name: res.name || '',
        description: res.description || ''
      }
    });
  }


  const handleClickAdd = () => {
    setFormListId(null);
    setDisplayformDetails(null);
    navigate(ROUTES.SETTING_ADD_FORM_TEMPLATE.main.href);
    setFormVisible(true); // Set form visible to true for displaying the form
  };

  return (
    <SideBar lean={true}>
      <Grid container mt={2} direction="column" p={1}>
        <Button
          sx={{
            borderRadius: (theme) => theme.spacing(1.5),
            p: 0.5,
            py: 1.2,
            mt: 0,
            mb: 2,
            fontSize: '14px !important',
          }}
          variant="contained"
          size="small"
          fullWidth
          startIcon={<AddSvg />}
          onClick={handleClickAdd}
        >
          Add Form Template
        </Button>
      </Grid>
      <Grid item>
        {displayFormList &&
          displayFormList.map((item) => (
            <Body2
              key={item._id} // Add a unique key for each item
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
              onClick={() => handleClick(item._id)}
            >
              {item.name}
            </Body2>
          ))}
      </Grid>
    </SideBar>
  );
};
