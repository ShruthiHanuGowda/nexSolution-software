import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { Box } from '@flyksoft/design/components/importer';
const FormList = [
  'First/Last Name',
  'Email',
  'Phone Number',
  'Birthday',
  'Short Answer',
  'Long Answer',
  'Dropdown',
  'Multiple Choice',
  'Choose One',
  'Toggle',
  'Image/PDF Upload',
  'Image Markup',
  'Signature',
  'Logout/Section Title',
  'Layout- Text Block',
  'Appointment Details',
];

export const FormTemplateFormField = () => {
  return (
    <Grid container lg={10} sx={{ width: '100%' }} direction='column'>
      <Grid item>
        <Body2 fontWeight={600} fontSize={16}>
          Form Fields
        </Body2>
      </Grid>
      <Grid item mt={2}>
        <Body2 fontSize={14} fontWeight={500} sx={{ color: '#808080' }}>
          Get started by adding your first form field from the list below.
        </Body2>
      </Grid>
      <Grid mt={3} item sx={{ display: 'flex', flexWrap: 'wrap' }}>
        {FormList.map((item) => {
          return (
            <Box
              sx={{
                width: '300px',
                borderRadius: '15px',
                border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
                backgroundColor: (theme: any) => theme.palette.background.paper,
              }}
              py={2}
              px={2}
              m={1}
              ml={0}
            >
              {item}
            </Box>
          );
        })}
      </Grid>
    </Grid>
  );
};
