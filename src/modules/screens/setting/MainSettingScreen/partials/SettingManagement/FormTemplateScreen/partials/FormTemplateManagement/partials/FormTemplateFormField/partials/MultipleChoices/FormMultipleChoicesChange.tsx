import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { Body2, Box, Button, FormControlLabel, Switch } from '@flyksoft/design';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { addItem } from 'reducers/index';
import { useDispatch } from 'react-redux';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { TrashSvg } from '@flyksoft/icons/svg/common/TrashSvg';

export const FormMultipleChoices = (props) => {
  const [birthday, setBirthday] = useState('');
  const [availableOption, setAvailableOption] = useState([{ id: 1 }])
  const theme = useTheme();
  const dispatch = useDispatch();

  const addOption = () => {
    setAvailableOption((prevState) => [...prevState, { id: availableOption.length + 1 }])
  }

  const removeOption = (id) => {
    setAvailableOption((prevState) => prevState.filter(item => item.id !== id))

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
              Multiple Choice
            </Body2>
          </Grid>
          <Grid item my={2}>
            <Body2 sx={{
              color: " #808080"
            }}
              fontWeight={500}
              fontSize={14}
            >
              A list of options will be displayed where multiple options can be selected.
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
              Field Lable
            </Body2>
            <InputText
              value={birthday}
              onChange={(e) => setBirthday(e.target.value)}
              size='small'
              placeholder='Enter field title'
            />
          </Grid>
          <Grid item>
            {availableOption.map((option) => {
              return (
                <Box>
                  <Body2
                    sx={{
                      color: (theme: any) => theme.palette.text.primary,
                      fontWeight: 600,
                      fontSize: 13,
                    }}
                    mt={2}
                    mb={1}
                  >
                    Add available options
                  </Body2>
                  <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                    <InputText
                      value={birthday}
                      onChange={(e) => console.log('dsd')}
                      size='small'
                      placeholder='Enter option'
                    />
                    <TrashSvg onClick={() => removeOption(option.id)} style={{ marginLeft: '10px' }} />
                  </Box>
                </Box>
              )
            })}
          </Grid>
          <Grid item>
            <Box display='flex' sx={{ mt: 3, alignItem: 'center' }} flexDirection='row'>
              <AddSquare
                style={{ cursor: 'pointer', width: '15px', height: '15px' }}
                onClick={() => addOption()}
              />{' '}
              <Body2
                alignItems='center'
                justifyContent='center'
                display='flex'
                sx={{
                  ml: 1,
                  color: (theme: any) => theme.palette.primary.main,
                  cursor: 'pointer',
                }}
                onClick={() => addOption()}
              >
                Add Category
              </Body2>
            </Box>
          </Grid>
          <Grid mt={2} item sx={{ display: 'flex', flexDirection: 'column' }}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
              }}
              control={<Switch size='medium' />}
              label='Require this field'
            />
          </Grid>
          <Grid item>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined' onClick={() => props.onChange()}>Cancel</Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                onClick={() => { { dispatch(addItem('dropdown')); props.onChange() } }}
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
