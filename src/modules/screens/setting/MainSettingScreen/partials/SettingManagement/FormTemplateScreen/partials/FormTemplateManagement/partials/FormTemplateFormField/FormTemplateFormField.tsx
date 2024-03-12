import { useState } from 'react';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { DropMenue } from '@flyksoft/modules/Components/DropMenue/DropMenue';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { FormEmailChange } from './partials/FormEmailChange/FormEmailChange';
import { FormNameChange } from './partials/FormNameChange/FormNameChange';
import { FormPhoneNumberChange } from './partials/FormPhoneNumberChange/FormPhoneNumberChange';
import { FormAnswerChange } from './partials/FormAnswerChange/FormAnswerChange';
import { FormBirthdayChange } from './partials/FormBirthdayChange/FormBirthDayChange';
import { FormDropdownChange } from './partials/FormDropDownChange/FormDropDownChange';
import { FormMultipleChoices } from './partials/MultipleChoices/FormMultipleChoicesChange';
import { FormChooseOne } from './partials/FormChooseOne/FormChooseOne';
import { FormToggleChange } from './partials/FormToggleChange/FormToggleChange';
import { FormImageMarkup } from './partials/FormImageMarkup/FormImageMarkup';
import { FormImageUpload } from './partials/FormImageUpload/FormImageUpload';
import { FormSignatureChange } from './partials/FormSignatureChange/FormSignatureChange';
import { FormTextBlock } from './partials/FormTextBlockChange/FormTextBlockChange';
import { FormAppointmentDetails } from './partials/FormAppointmentDetails/FormAppointmentDetails';
import { FormLayoutChange } from './partials/FormLayoutChange/FormLayoutChange';
import { ClickText } from '@flyksoft/modules/Components/ClickText/ClickText';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { ROUTES } from '@flyksoft/routes/router';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
export const FormTemplateFormField = () => {
  const DropMenueItems = [
    {
      lable: 'Edit',
      icon: <EditSvg />,
      onClick: () => navigate(ROUTES.SETTING_EDIT_EXPENSES.main.href),
    },
    {
      lable: 'Delete',
      icon: <DeleteSvg />,
      onClick: () => console.log('deletion'),
    },
  ];
  const navigate = useNavigate();
  const formField = useSelector((formField) => formField.formField);
  const [formType, setFormType] = useState('')
  const [FormList, setFormList] = useState([
    { title: 'First/Last Name', visited: false },
    { title: 'Email', visited: false },
    { title: 'Phone Number', visited: false },
    { title: 'Birthday', visited: false },
    { title: 'Short Answer', visited: false },
    { title: 'Long Answer', visited: false },
    { title: 'Dropdown', visited: false },
    { title: 'Multiple Choice', visited: false },
    { title: 'Choose One', visited: false },
    { title: 'Toggle', visited: false },
    { title: 'Image/PDF Upload', visited: false },
    { title: 'Image Markup', visited: false },
    { title: 'Signature', visited: false },
    { title: 'Loyout/Section Title', visited: false },
    { title: 'Layout- Text Block', visited: false },
    { title: 'Appointment Details', visited: false },
  ]);
  const [addState, setAddState] = useState(false)
  const addFormHandler = (title) => {
    setFormType('');
    setAddState(true);
    changeFieldToVisited(title)
  }
  const changeFieldToVisited = (title) => {
    setFormList(prevState => prevState.map((field) => {
      if (title === field.title) {
        return {
          ...field,
          visited: true
        }
      } else return field
    }))
  }
  const FormHandler = () => {
    if (!formType.length) { return null }
    switch (formType) {
      case 'First/Last Name':
        return <FormNameChange onChange={(title) => addFormHandler(title)} />
      case 'Email':
        return <FormEmailChange onChange={(title) => addFormHandler(title)} />
      case 'Phone Number':
        return <FormPhoneNumberChange onChange={(title) => addFormHandler(title)} />
      case 'Birthday':
        return <FormBirthdayChange onChange={(title) => addFormHandler(title)} />
      case 'Short Answer':
        return <FormAnswerChange type={"Short"} onChange={(title) => addFormHandler(title)} />
      case 'Long Answer':
        return <FormAnswerChange type={"Long"} onChange={(title) => addFormHandler(title)} />
      case 'Dropdown':
        return <FormDropdownChange onChange={(title) => addFormHandler(title)} />
      case 'Multiple Choice':
        return <FormMultipleChoices onChange={(title) => addFormHandler(title)} />
      case 'Choose One':
        return <FormChooseOne onChange={(title) => addFormHandler(title)} />
      case 'Toggle':
        return <FormToggleChange onChange={(title) => addFormHandler(title)} />
      case 'Image/PDF Upload':
        return <FormImageUpload onChange={(title) => addFormHandler(title)} />
      case 'Image Markup':
        return <FormImageMarkup onChange={(title) => addFormHandler(title)} />
      case 'Signature':
        return <FormSignatureChange onChange={(title) => addFormHandler(title)} />
      case 'Loyout/Section Title':
        return <FormLayoutChange onChange={(title) => addFormHandler(title)} />
      case 'Layout- Text Block':
        return <FormTextBlock onChange={(title) => addFormHandler(title)} />
      case 'Appointment Details':
        return <FormAppointmentDetails onChange={(title) => addFormHandler(title)} />
        break;
      default:
        break;
    }
  }
  const printFields = () => {
    return !formType.length && !addState
  }

  return (
    <Grid container lg={10} sx={{ width: '100%' }} direction='column'>
      <Grid item sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
        <Body2 fontWeight={600} fontSize={16}>
          Form Fields
        </Body2>
        <Body2 fontWeight={600} fontSize={16} sx={{ color: '#EB5F8C' }}>
          Reorder
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 fontSize={14} fontWeight={500} sx={{ color: '#808080' }}>
          Get started by adding your first form field from the list below.
        </Body2>
      </Grid>
      <Grid container my={2} sx={{ width: '100%' }}>
        {formField?.map((item) => <Grid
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
          <DropMenue items={DropMenueItems} />
        </Grid>)}
      </Grid>
      <Grid mt={3} container gap={2}>
        {printFields() ? FormList.map((item) => {
          return (
            <Grid
              sx={{
                borderRadius: '15px',
                border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
                backgroundColor: (theme: any) => theme.palette.background.paper,
                cursor: 'pointer',
                color: (theme: any) => item.visited ? theme.palette.grey[400] : 'black'
              }}
              py={2}
              px={2}
              lg={5}
              xl={5}
              onClick={() => { if (!item.visited) { setFormType(item.title); setAddState(true) } }}
            >
              {item.title}
            </Grid>
          );
        }) : null}
        {FormHandler()}
        {
          (!formType.length && addState) && <ClickText
            ClickIcon={<AddSquare style={{ width: '20px', height: '20px', cursor: 'pointer' }} onClick={() => setAddState(false)} />}
            text={'Add Form Field'}
            onClick={() => setAddState(false)}
          />
        }
      </Grid>
    </Grid>
  );
};
