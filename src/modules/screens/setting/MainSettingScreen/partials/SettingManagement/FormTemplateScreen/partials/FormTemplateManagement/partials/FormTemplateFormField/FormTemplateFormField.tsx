import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import Paper from '@mui/material/Paper';
import { styled } from '@mui/material/styles';
import useHttp from 'hooks/useHttp';
import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { FormAnswerChange } from './partials/FormAnswerChange/FormAnswerChange';
import { FormAppointmentDetails } from './partials/FormAppointmentDetails/FormAppointmentDetails';
import { FormBirthdayChange } from './partials/FormBirthdayChange/FormBirthDayChange';
import { FormDropdownChange } from './partials/FormDropDownChange/FormDropDownChange';
import { FormEmailChange } from './partials/FormEmailChange/FormEmailChange';
import { FormImageMarkup } from './partials/FormImageMarkup/FormImageMarkup';
import { FormImageUpload } from './partials/FormImageUpload/FormImageUpload';
import { FormLayoutChange } from './partials/FormLayoutChange/FormLayoutChange';
import { FormNameChange } from './partials/FormNameChange/FormNameChange';
import { FormPhoneNumberChange } from './partials/FormPhoneNumberChange/FormPhoneNumberChange';
import { FormSignatureChange } from './partials/FormSignatureChange/FormSignatureChange';
import { FormTextBlock } from './partials/FormTextBlockChange/FormTextBlockChange';
import { FormToggleChange } from './partials/FormToggleChange/FormToggleChange';
import { FormMultipleChoices } from './partials/MultipleChoices/FormMultipleChoicesChange';

const Item = styled(Paper)(({ theme }) => ({
  backgroundColor: '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  textAlign: 'center',
  color: theme.palette.text.secondary,
  ...theme.applyStyles('dark', {
    backgroundColor: '#1A2027',
  }),
}));

const formFields = [
  { type: "name", title: 'First/Last Name', visited: false },
  { type: "email", title: 'Email', visited: false },
  { type: "phone", title: 'Phone Number', visited: false },
  { type: "birthday", title: 'Birthday', visited: false },
  { type: "shortAnswer", title: 'Short Answer', visited: false },
  { type: "longAnswer", title: 'Long Answer', visited: false },
  { type: "dropdown", title: 'Dropdown', visited: false },
  { type: "multipleChoice", title: 'Multiple Choice', visited: false },
  { type: "oneChoice", title: 'Choose One', visited: false },
  { type: "toggle", title: 'Toggle', visited: false },
  { type: "uploadFile", title: 'Image/PDF Upload', visited: false },
  // { type: "imageMarkup", title: 'Image Markup', visited: false },
  { type: "signature", title: 'Signature', visited: false },
  { type: "layout", title: 'Loyout/Section Title', visited: false },
  { type: "layoutTextBlock", title: 'Layout-Text Block', visited: false },
  // { type: "appointmentDetails", title: 'Appointment Details', visited: false },
]

export const FormTemplateFormField = () => {
  const { name } = useParams()
  const { sendRequest: fetchApi } = useHttp()
  const { sendRequest, loading } = useHttp()
  const [addedList, setAddedLists]: any = useState([]);
  const [formType, setFormType] = useState('')

  const DropMenueItems = [
    {
      lable: 'Edit',
      icon: <EditSvg />,
      onClick: () => { },
    },
    {
      lable: 'Delete',
      icon: <DeleteSvg />,
      onClick: () => { },
    },
  ];

  useEffect(() => {
    fetchApi({ url: `/form/${name}/items` }, onSuccessFetchForm)
  }, []);

  const onSuccessFetchForm = (response) => {
    setAddedLists(response.items);
  }

  const addItemAPI = (body) => {
    sendRequest({ url: `/form/${name}/items`, method: "PATCH", body: { items: [...addedList, body] } }, () => onSuccessAddItemAPI(body))
  }


  const onSuccessAddItemAPI = (item) => {
    setFormType('');
    setAddedLists([...addedList, item])
  }


  const FormHandler = () => {
    if (!formType.length) { return null }
    switch (formType) {
      case 'First/Last Name':
        return <FormNameChange
          onCancel={() => setFormType('')}
          loading={loading}
          onChange={(body) => addItemAPI(body)} />
      case 'Email':
        return <FormEmailChange
          loading={loading}
          onCancel={() => setFormType('')}
          onChange={(body) => addItemAPI(body)} />
      case 'Phone Number':
        return <FormPhoneNumberChange
          loading={loading}
          onCancel={() => setFormType('')}
          onChange={(body) => addItemAPI(body)} />
      case 'Birthday':
        return <FormBirthdayChange
          loading={loading}
          onCancel={() => setFormType('')}
          onChange={(body) => addItemAPI(body)} />
      case 'Short Answer':
        return <FormAnswerChange
          loading={loading}
          onCancel={() => setFormType('')}
          onChange={(body) => addItemAPI(body)}
          type="shortAnswer"
          title='Short Answer' />
      case 'Long Answer':
        return <FormAnswerChange loading={loading}
          onCancel={() => setFormType('')}
          onChange={(body) => addItemAPI(body)}
          type="longAnswer"
          title='Long Answer' />
      case 'Dropdown':
        return <FormDropdownChange
          loading={loading}
          onCancel={() => setFormType('')}
          onChange={(body) => addItemAPI(body)} />
      case 'Multiple Choice':
        return <FormMultipleChoices
          title={"Multiple Choice"}
          type={"multipleChoice"}
          loading={loading}
          onCancel={() => setFormType('')}
          onChange={(body) => addItemAPI(body)} />
      case 'Choose One':
        return <FormMultipleChoices
          title={"One Choice"}
          type={"oneChoice"}
          loading={loading}
          onCancel={() => setFormType('')}
          onChange={(body) => addItemAPI(body)} />
      case 'Toggle':
        return <FormToggleChange
          loading={loading}
          onCancel={() => setFormType('')}
          onChange={(body) => addItemAPI(body)} />
      case 'Image/PDF Upload':
        return <FormImageUpload
          loading={loading}
          onCancel={() => setFormType('')}
          onChange={(body) => addItemAPI(body)} />
      case 'Image Markup':
        return <FormImageMarkup onChange={(title) => addItemAPI(title)} />
      case 'Signature':
        return <FormSignatureChange
          loading={loading}
          onCancel={() => setFormType('')}
          onChange={(body) => addItemAPI(body)} />
      case 'Loyout/Section Title':
        return <FormLayoutChange
          loading={loading}
          onCancel={() => setFormType('')}
          onChange={(body) => addItemAPI(body)} />
      case 'Layout-Text Block':
        return <FormTextBlock
          loading={loading}
          onCancel={() => setFormType('')}
          onChange={(body) => addItemAPI(body)} />
      case 'Appointment Details':
        return <FormAppointmentDetails onChange={(title) => addItemAPI(title)} />
        break;
      default:
        break;
    }
  }
  // const printFields = () => {
  //   return !formType.length && !addState && formList.length == 0
  // }
  return (
    <Grid container lg={10} sx={{ width: '100%', display: 'flex', flexDirection: 'row', }} direction='column'>
      <Grid item sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between' }}>
        <Body2 fontWeight={600} fontSize={16}>
          Form Fields
        </Body2>
        <Body2 fontWeight={600} fontSize={16} sx={{ color: '#EB5F8C' }}>
          Reorder
        </Body2>
      </Grid>
      <Grid mt={3} mb={3} container gap={2}>
        {addedList?.length === 0 ? (  // Check if formList is empty
          <Body2 fontSize={14} fontWeight={500} sx={{ color: '#808080', textAlign: 'center', width: '100%' }}>
            Get started by adding your first form field from the list below.
          </Body2>
        ) : (
          addedList?.map((item, index) => (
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
            >
              <Body2>{item.label}</Body2>
            </Grid>
          ))
        )}
      </Grid>
      {/* <Grid container my={2} sx={{ width: '100%' }}>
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
      </Grid> */}
      {formType ? FormHandler() :
        <Grid >
          <Body2>Add new Field</Body2>
          <Grid mt={1} container gap={2}>
            {
              formFields.map((item) => {
                return (
                  <Grid
                    sx={{
                      borderRadius: '15px',
                      border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
                      backgroundColor: (theme: any) => theme.palette.background.paper,
                      cursor: 'pointer',
                      color: (theme: any) => (addedList.map(item => item.type).includes(item.type)) ? theme.palette.grey[400] : 'black'
                    }}
                    py={2}
                    px={2}
                    lg={5}
                    xl={5}
                    onClick={() => { if (!addedList.map(item => item.type).includes(item.type)) { setFormType(item.title) } }}
                  >
                    <Body2>{item.title}</Body2>
                  </Grid>
                )
              })}

            {/* <ClickText
          ClickIcon={<AddSquare style={{ width: '20px', height: '20px', cursor: 'pointer' }}
            onClick={() => setAddState(false)} />}
          text={'Add Form Field'}
          onClick={() => setAddState(false)}
        /> */}

          </Grid></Grid>}
    </Grid>
  );
};

