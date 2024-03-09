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
import { ROUTES } from '@flyksoft/routes/router';

export const FormTemplateFormField = () => {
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

  const FormHandler = () => {
    if (!formType.length) return
    switch (formType) {
      case 'First/Last Name':
        return <FormNameChange onChange={() => setFormType('')} />
      case 'Email':
        return <FormEmailChange onChange={() => setFormType('')} />
      case 'Phone Number':
        return <FormPhoneNumberChange onChange={() => setFormType('')} />
      case 'Birthday':
        return <FormBirthdayChange onChange={() => setFormType('')} />
      case 'Short Answer':
        return <FormAnswerChange type={"Short"} onChange={() => setFormType('')} />
      case 'Long Answer':
        return <FormAnswerChange type={"Long"} onChange={() => setFormType('')} />
      case 'Dropdown':
        return <FormDropdownChange onChange={() => setFormType('')} />
      case 'Multiple Choice':
        return <FormMultipleChoices onChange={() => setFormType('')} />
      case 'Choose One':
        return <FormChooseOne onChange={() => setFormType('')} />
      case 'Toggle':
        return <FormToggleChange onChange={() => setFormType('')} />
      case 'Image/PDF Upload':
        return <FormImageUpload onChange={() => setFormType('')} />
      case 'Image Markup':
        return <FormImageMarkup onChange={() => setFormType('')} />
      case 'Signature':
        return <FormSignatureChange onChange={() => setFormType('')} />
      case 'Loyout/Section Title':
        return <FormLayoutChange onChange={() => setFormType('')} />
      case 'Layout- Text Block':
        return <FormTextBlock onChange={() => setFormType('')} />
      case 'Appointment Details':
        return <FormAppointmentDetails onChange={() => setFormType('')} />
        break;
      default:
        break;
    }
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
          <DropMenue />
        </Grid>)}
      </Grid>
      <Grid mt={3} container gap={2}>
        {!formType.length && FormList.map((item) => {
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
              onClick={() => setFormType(item.title)}
            >
              {item.title}
            </Grid>
          );
        })}
        {FormHandler()}
      </Grid>
    </Grid>
  );
};
