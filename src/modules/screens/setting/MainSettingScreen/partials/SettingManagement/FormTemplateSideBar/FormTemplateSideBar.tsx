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

export const FormTemplateSideBar = () => {
  const { createdVal, setCreatedVal, resultFormData, formListId, setFormListId, displayFormList, setDisplayFormList, displayformDetails, setDisplayformDetails, isFormVisible, setFormVisible }: any = useContext(AppContext);
  const navigate = useNavigate();
  const location = useLocation();

  console.log("createdVal", createdVal)
  const isActive = (path: string) => {
    return location.pathname.includes(path);
  };
  // Fetch the form list once when the component mounts
  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${BASE_URL}/forms`);
        console.log('Latest form list:', res.data.results);
        setDisplayFormList(res.data.results);
        const arrayList = res.data.results;
        const lastObject = arrayList[arrayList.length - 1]
        const lastId = lastObject._id;
        const lastName = lastObject.name;
        console.log("lastName", lastName)
        setCreatedVal(lastId)
        //setCreatedVal(res.data.results)
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, [resultFormData, setDisplayFormList, displayformDetails, formListId]); // Empty dependency array means this will run once when the component mounts


  const handleClick = async (id: string) => {
    try {
      // Fetch form details first
      const res = await axios.get(`${BASE_URL}/form/${id}/details`);
      console.log('Details:', res.data);
      setDisplayformDetails(res.data); // Update state with the fetched details

      // After fetching details, set the form list ID
      setFormListId(id);

      // Navigate with the name and description
      navigate('/en/setting/form-templates/survey/detail', {
        state: {
          name: res.data.name || '', // Use the fetched name
          description: res.data.description || '' // Use the fetched description
        }
      });
    } catch (error) {
      console.error('Error fetching form details:', error);
    }
  };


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
          displayFormList.slice().reverse().map((item) => (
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
