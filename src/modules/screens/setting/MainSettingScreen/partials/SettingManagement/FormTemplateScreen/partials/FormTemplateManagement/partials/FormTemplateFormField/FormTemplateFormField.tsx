import { useState , useReducer} from 'react';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { Box } from '@flyksoft/design/components/importer';
import { FormNameChange } from './partials/FormNameChange/FormNameChange';
import { FormFieldItemReducer } from 'reducers/appReducers/Setting/FormFieldsItems/FormFieldsItems';
import { DropMenue } from '@flyksoft/modules/Components/DropMenue/DropMenue';
import { ROUTES } from '@flyksoft/routes/router';
import {useNavigate} from 'react-router-dom';


const initialState: string[] = ['first/last name']

export const FormTemplateFormField = () => {
  const [state, dispatch] = useReducer(FormFieldItemReducer, initialState);
  const navigate = useNavigate();
const FormList = [
  {title: 'First/Last Name',url: ROUTES.SETTING_FORM_TEMPLATE_NAME_FORM_CHANGE.main.href},
  {title: 'Email' ,url: ROUTES.SETTING_FORM_TEMPLATE_EMAIL_FORM_CHANGE.main.href},
  {title: 'Phone Number', url: ROUTES.SETTING_FORM_TEMPLATE_PHONE_NUMBER_FORM_CHANGE.main.href},
  {title: 'Birthday' ,url: "birthday"},
  {title: 'Short Answer', url : "answer"},
  {title: 'Long Answer', url :'ansewr'},
  {title: 'Dropdown', url :'dropdown'},
  {title: 'Multiple Choice', url: 'multiplechoice'},
  {title: 'Choose One', url :'chooseone'},
  {title: 'Toggle', url: 'toggle'},
  {title: 'Image/PDF Upload', url: 'image/pdf'},
  {title: 'Image Markup', url : 'imagemarkup'},
  {title: 'Signature', url: 'signature'},
  {title: 'Logout/Section Title', url: 'logout'},
  {title: 'Layout- Text Block', url: 'layout'},
  {title: 'Appointment Details', url: 'appointment'},
];

  console.log('state: '  ,state);

  return (
    <Grid container lg={10} sx={{ width: '100%' }} direction='column'>
      <Grid item sx={{display : 'flex' , flexDirection : 'row' , justifyContent: 'space-between'}}>
        <Body2 fontWeight={600} fontSize={16}>
          Form Fields
        </Body2>
        <Body2 fontWeight={600} fontSize={16} sx={{color : '#EB5F8C'}}>
          Reorder
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 fontSize={14} fontWeight={500} sx={{ color: '#808080' }}>
          Get started by adding your first form field from the list below.
        </Body2>
      </Grid>
      <Grid container my={2} sx={{width: '100%'}}>
        {state.map((item) => <Grid
              sx={{
                borderRadius: '15px',
                border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
                backgroundColor: (theme: any) => theme.palette.background.paper,
                justifyContent: 'space-between',
                display: 'flex'
              }}
              lg={12}
              xl={12}
              py={2}
              px={2}
              my={1}
            >
              <Body2>
                {item}
              </Body2>
              <DropMenue />
            </Grid>)}
      </Grid>
      <Grid mt={3} container gap={2}>
        {FormList.map((item) => {
          return (
            <Grid
              sx={{
                borderRadius: '15px',
                border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
                backgroundColor: (theme: any) => theme.palette.background.paper,
                cursor: 'pointer'
              }}
              py={2}
              px={2}
              lg={5}
              xl={5}
              onClick={() => navigate(item.url)}
            >
              {item.title}
            </Grid>
          );
        })}
      </Grid>
    </Grid>
  );
};
