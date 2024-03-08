import { useState, useEffect } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { addItem } from 'reducers/index';
import { useDispatch } from 'react-redux';
import {
  Body2,
  Box,
  Button,
  InputText,
  MenuItem,
  Select,
  Switch
} from '@flyksoft/design/components';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import { UploadSvg } from '@flyksoft/icons/svg/common/UploadSvg';
import Checkbox from '@mui/material/Checkbox';
import ListItemText from '@mui/material/ListItemText';

const markuptools = [
  'Pen',
  'Highlighter',
  'Note',
  'Text',
  'Arrow',
  'Line',
  'Rectangle',
  'Ellipse'
]

export const FormImageMarkup = (props) => {
  const [email, setEmail] = useState('');
  const [selectMarkup, setSelectMarkup] = useState<string[]>(['Select markup tools']);
  const [imageType, setImageType] = useState('')
  const theme = useTheme();
  const dispatch = useDispatch();

  function handleImageTypeChange(event: React.ChangeEvent<HTMLInputElement>) {
    setImageType((event.target as HTMLInputElement).value);
  }
  return (
    <>
      <Grid container direction=' column' lg={10}>
        <Grid item>
          <Body2 fontSize={16} fontWeight={600}>
            Form Fields
          </Body2>
        </Grid>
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
          mt={2}
          mb={20}
        >
          <Grid item my={2}>
            <Body2 fontSize={16} fontWeight={600}>
              Image Markup
            </Body2>
          </Grid>
          <Grid item my={2}>
            <Body2 sx={{ color: "#808080" }} fontWeight={500} fontSize={14}>
              Displays an image with the ability to add annotations and other markups.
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
              Prompt
            </Body2>
            <InputText
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              size='small'
              placeholder='Enter Prompt'
            />
          </Grid>
          <Grid mt={2} item sx={{ display: 'flex', flexDirection: 'column' }}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
                fontSize: 13,
              }}
              mb={1}
            >
              Enable Markup Tools
            </Body2>
            <Select
              value={selectMarkup}
              onChange={(value) => {
                setSelectMarkup(value)
              }}
              defaultValue='Select markup tools'
              fullWidth
              name='duration'
              multiple
            >
              {markuptools.map((name) => (
                <MenuItem key={name} value={name}>
                  <Checkbox checked={selectMarkup.indexOf(name) > -1} />
                  <ListItemText primary={name} />
                </MenuItem>
              ))}
            </Select>
          </Grid>
          <Grid item mt={3} mb={2}>
            <Body2 fontWeight={500} fontSize={16}>
              Image Type
            </Body2>
          </Grid>
          <Grid item>
            <RadioGroup
              aria-labelledby='demo-controlled-radio-buttons-group'
              name='controlled-radio-buttons-group'
              value={imageType}
              onChange={handleImageTypeChange}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                width: '100%',
                '.MuiFormControlLabel-root': {
                  marginRight: 0,
                  marginLeft: 0,
                },
              }}
            >
              <FormControlLabel
                sx={{
                  '& .MuiTypography-root': {
                    fontSize: '14px',
                    fontWeight: 600,
                  },
                  marginLeft: '8px',
                }}
                value={'template'}
                control={<Radio />}
                label='Template'
              />
              <Body2
                sx={{
                  color: '#808080',
                  fontWeight: 600,
                  pb: 1,
                }}
                ml={5}
              >
                Provide an image to mark up when filling out the form
              </Body2>
              {
                imageType === 'template' ?
                  <Box ml={5} mb={4} display='flex' mt={2} flexDirection='row'>
                    <UploadSvg
                      style={{ cursor: 'pointer' }}
                      onClick={() => console.log('ads')}
                    />{' '}
                    <Body2
                      alignItems='center'
                      justifyContent='center'
                      display='flex'
                      fontSize={15}
                      fontWeight={500}
                      sx={{
                        ml: 1,
                        color: (theme: any) => theme.palette.primary.main,
                        cursor: 'pointer',
                      }}
                      onClick={() => console.log('add op')}
                    >
                      Upload an image
                    </Body2>
                  </Box>
                  : null
              }
              <FormControlLabel
                value={'userprovider'}
                sx={{
                  '& .MuiTypography-root': {
                    fontSize: '14px',
                    fontWeight: 600,
                  },
                  marginLeft: '8px',
                }}
                control={<Radio />}
                label='User provided'
              />
              <Body2
                sx={{
                  color: '#808080',
                  fontWeight: 600,
                  pb: 1,
                }}
                ml={5}
              >
                Select the resources that can be used for this service.
              </Body2>
            </RadioGroup>
          </Grid>
          <Grid item ml={2}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
                mt: 2,
              }}
              control={<Switch size='medium' />}
              label='Require this field'
            />
          </Grid>
          <Grid item>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined' onClick={() => { props.onChange() }}>Cancel</Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                onClick={() => { { dispatch(addItem('markup')); props.onChange() } }}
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
