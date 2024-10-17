import { Body2 } from '@flyksoft/design/components';
import { Grid } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { useTheme } from '@mui/system';
import { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';

export const FormTemplateAdvance = (props: any) => {
  const theme = useTheme();
  const [value, setValue] = useState('');
  const [isEditing, setIsEditing] = useState(false); // State to toggle editing mode

  const handleEditClick = () => {
    setIsEditing((prev) => !prev); // Toggle the editing state
  };

  const handleSave = () => {
    // Handle saving the value (e.g., to a backend or local state)
    console.log('Saved Value:', value); // Example of saving action
    setIsEditing(false); // Exit editing mode
  };

  return (
    <Grid container lg={10} sx={{ width: '100%' }}>
      <Grid
        item
        p={2}
        lg={11}
        sx={{
          borderRadius: (theme) => theme.spacing(2.5),
          border: (theme) => `2px solid ${theme.palette.grey[200]}`,
          backgroundColor: (theme) => theme.palette.background.paper,
          width: '550px',
          [theme.breakpoints.down('sm')]: {
            width: 'auto',
          },
        }}
        direction='column'
        mt={4}
      >
        <Grid container justifyContent='space-between' alignItems='center'>
          <Body2 fontWeight={600} fontSize={20}>
            Confirmation Message
          </Body2>
          <Button
            sx={{
              borderRadius: (theme) => theme.spacing(1.5),
              backgroundColor: (theme) => theme.palette.background.paper,
              border: (theme) => `1px solid ${theme.palette.grey[400]} !important`,
              color: 'black !important',
              p: 1,
              py: 1,
              pl: 2,
              pr: 2,
              fontSize: '16px !important',
            }}
            variant='outlined'
            size='small'
            startIcon={<EditSvg />}
            onClick={isEditing ? handleSave : handleEditClick} // Call appropriate function based on editing state
          >
            {isEditing ? 'Save' : 'Edit'}
          </Button>
        </Grid>
        <Grid item>
          <Body2
            mt={3}
            sx={{ color: '#808080' }}
            fontSize={14}
            fontWeight={500}
          >
            Optionally display a custom message on the confirmation screen that
            is visible after somebody successfully submitted the form.
          </Body2>
        </Grid>
        <Grid mt={4} item>
          <Body2 fontWeight={600} fontSize={16} sx={{ color: '#808080' }}>
            Custom confirmation message
          </Body2>
        </Grid>
        <Grid mt={2} item>
          {isEditing ? ( // Show the ReactQuill editor when in editing mode
            <ReactQuill theme="snow" value={value} onChange={setValue} />
          ) : "-"}
        </Grid>
      </Grid>
    </Grid>
  );
};
