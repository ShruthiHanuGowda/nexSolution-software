import { Body2, Box, Button, FormControlLabel, Switch } from '@flyksoft/design';
import { Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { useTheme } from '@mui/system';
import { useState } from 'react';

const FormAnswerChange = ({ loading, onCancel, onChange, type, title }) => {

  const theme = useTheme();
  const [label, setLabel] = useState('');
  const [placeholder, setPlaceholder] = useState('');
  const [isRequired, setIsRequired] = useState(false);

  const handleClick = async () => {
    const body =
    {

      "type": type,
      "required": isRequired,
      "label": label || title,
      placeholder: `Entre ${title} placeholder`
    }
    onChange(body)
  };

  const handleChangeRequired = (event) => {
    setIsRequired(event.target.checked); // Update state based on switch position
  };

  return (
    <>
      <Grid container direction='column' lg={10}>
        <Grid
          container
          p={3}
          sx={{
            borderRadius: (theme: any) => theme.spacing(2.5),
            border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
            backgroundColor: (theme: any) => theme.palette.background.paper,
            width: '550px',
            [theme.breakpoints.down('sm')]: {
              width: 'auto',
            },
          }}
          direction='column'
          mb={20}
        >
          <Grid item my={2}>
            <Body2 fontSize={16} fontWeight={600}>
              {type} Answer
            </Body2>
          </Grid>
          <Grid item my={2}>
            <Body2 sx={{ color: "#808080" }} fontWeight={500} fontSize={14}>
              Displays a single line textbox for up to 250 characters.
            </Body2>
          </Grid>
          <Grid item my={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              Field Label
            </Body2>
            <InputText
              value={label}
              onChange={(e) => setLabel(e.target.value)}
              size='small'
              placeholder='Enter field label'
            />
          </Grid>
          <Grid item my={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              Placeholder Text
            </Body2>
            <InputText
              value={placeholder}
              onChange={(e) => setPlaceholder(e.target.value)}
              size='small'
              placeholder='Enter placeholder text'
            />
          </Grid>
          <Grid mt={2} item sx={{ display: 'flex', flexDirection: 'column' }}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              control={<Switch size='medium' onChange={handleChangeRequired} />}
              label='Require this field'
            />
          </Grid>
          <Grid item>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button
                variant='outlined' onClick={onCancel}
                sx={{ borderRadius: '10px !important', px: 4 }}>Cancel</Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                onClick={handleClick}
                loading={loading}
              >
                Save
              </Button>
            </Box>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};
export default FormAnswerChange;