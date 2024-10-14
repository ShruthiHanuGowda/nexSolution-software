import { AppContext } from '@flyksoft/app/App';
import { Body2 } from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { BASE_URL } from '@flyksoft/helpers/constants';
import { AddSvg } from '@flyksoft/icons/svg/common/AddSvg';
import { SideBar } from '@flyksoft/modules/Components/SideBar/SideBar';
import { ROUTES } from '@flyksoft/routes/router';
import axios from 'axios';
import { useContext, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
// import constants from "./../../../../../../../constants/constants";

export const FormTemplateSideBar = () => {
  const { resultFormData, setFormListId, displayFormList, setDisplayFormList, displayformDetails, setDisplayformDetails, isFormVisible, setFormVisible }: any = useContext(AppContext)
  const navigate = useNavigate();
  const location = useLocation();
  const isActive = (path) => {
    return location.pathname.includes(path);
  };

  console.log("display", displayFormList, displayformDetails)

  useEffect(() => {
    const fetchData = async () => {
      // const headers = {
      //   'Content-Type': 'application/json',
      //   // 'token': constants.ACCESS_TOKEN
      // }
      try {
        const res = await axios.get(`${BASE_URL}/forms`);
        console.log("form list", res)
        setDisplayFormList(res.data.results)
      } catch (error) {
        console.error('Error posting data:', error);
      }
    };

    fetchData();
  }, [resultFormData, displayformDetails]);

  const handleClick = async (id) => {
    setFormListId(id)
    navigate('/en/setting/form-templates/survey/detail')
    // const headers = {
    //   'Content-Type': 'application/json',
    //   'token': constants.ACCESS_TOKEN
    // }
    try {
      const res = await axios.get(`${BASE_URL}/form/${id}/details`);
      console.log("details", res.data)
      setDisplayformDetails(res.data)
    } catch (error) {
      console.error('Error posting data:', error);
    }
  }

  const handleClickAdd = () => {
    navigate(ROUTES.SETTING_ADD_FORM_TEMPLATE.main.href)
    setFormVisible(true);
  }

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
          onClick={handleClickAdd}
        >
          Add Form Template
        </Button>
      </Grid>
      <Grid item>
        {
          displayFormList && displayFormList.map((item) => <Body2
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
            {item.name}</Body2>)
        }
      </Grid>
    </SideBar>
  );
};
