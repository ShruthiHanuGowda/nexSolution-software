import { Body2, Box, Button, FormControlLabel, Switch } from '@flyksoft/design';
import { Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { TrashSvg } from '@flyksoft/icons/svg/common/TrashSvg';
import { useTheme } from '@mui/system';
import { useState } from 'react';

export const FormDropdownChange = ({ loading, onCancel, onChange }) => {
  const [label, setLabel] = useState('');
  const [availableOption, setAvailableOption] = useState([{ id: 1 }])
  const [isRequired, setIsRequired] = useState(false);
  const theme = useTheme();

  const handleClick = async () => {
    const body =
    {

      "type": "dropdown",
      "label": label || "Dropdown",
      required: isRequired
    }
    onChange(body)
  };

  const addOption = () => {
    setAvailableOption((prevState) => [...prevState, { id: availableOption.length + 1 }])
  }

  const removeOption = (id) => {
    setAvailableOption((prevState) => prevState.filter(item => item.id !== id))

  }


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
              Dropdown
            </Body2>
          </Grid>
          <Grid item my={2}>
            <Body2 sx={{
              color: " #808080"
            }}
              fontWeight={500}
              fontSize={14}
            >
              Displays a dropdown, where only one option can be selected.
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
              placeholder='Enter Label'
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
                      value={''}
                      onChange={(e) => { }}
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
              control={<Switch size='medium' onChange={handleChangeRequired} />}
              label='Require this field'
            />
          </Grid>
          <Grid item>
            <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
              <Button variant='outlined' onClick={onCancel}>Cancel</Button>
              <Button
                sx={{ borderRadius: '10px !important', px: 4 }}
                variant='contained'
                onClick={handleClick}
                loading={loading}
                disabled={loading}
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
