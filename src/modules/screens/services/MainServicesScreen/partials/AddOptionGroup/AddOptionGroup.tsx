import { useState } from 'react';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { useTheme } from '@mui/system';
import { Box } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { useNavigate } from 'react-router-dom';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import RadioGroup from '@mui/material/RadioGroup';
import { NewOptionDrawer } from './partials/NewOptionDrawer/NewOptionDrawer';
import { Switch } from '@flyksoft/design/components/importer';

export const AddOptionGroup = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [optionalOrRequired, setOptionalOrRequired] = useState('');
  const [optionDrawer, setOptionDrawer] = useState(false);
  const [advanceShow, setAdvanceShow] = useState(false);
  const [showOptionPrices, setShowOptionPrices] = useState<boolean>(false);
  const [showBasePrices, setShowBasePrices] = useState<boolean>(false);
  const [showDurationChanges, setShowDurationChanges] =
    useState<boolean>(false);
  const [internalyOnly, setInternalyOnly] = useState<boolean>(false);
  const [showIconOnCalendar, setShowIconOnCalendar] = useState<boolean>(false);

  const handleRadioChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setOptionalOrRequired((event.target as HTMLInputElement).value);
  };

  return (
    <Grid
      container
      p={2}
      lg={8}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme: any) => theme.palette.background.paper,
        width: '600px', // Default width for larger screens
        [theme.breakpoints.down('sm')]: {
          width: 'auto', // Set width to auto for screens under 800px
        },
        height: 'fit-content',
      }}
      direction='column'
    >
      <Grid item>
        <Body2 fontSize={20} fontWeight={600} mt={3}>
          New Option Group
        </Body2>
      </Grid>
      <Grid item mt={4}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Prompt for customers
        </Body2>
        <InputText size='small' placeholder='e.g. Choose your add-ons' />
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 500,
          }}
          mb={1}
          mt={1}
        >
          This prompt will be visible to customers in online booking
        </Body2>
      </Grid>
      <Grid item mt={4}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Group Name
        </Body2>
        <InputText size='small' placeholder='e.g. Add-ons' />
      </Grid>
      <Grid item mt={4}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Available options
        </Body2>
        <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
          <AddSquare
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
            onClick={() => setOptionDrawer(true)}
          >
            Add Option
          </Body2>
        </Box>
      </Grid>
      <Grid item>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 500,
          }}
          mb={1}
          mt={3}
          fontSize={14}
        >
          Is this option group required or optional?
        </Body2>
      </Grid>
      <Grid item sx={{ ml: '10px' }}>
        <RadioGroup
          aria-labelledby='demo-controlled-radio-buttons-group'
          name='controlled-radio-buttons-group'
          value={optionalOrRequired}
          onChange={handleRadioChange}
        >
          <FormControlLabel
            value={'required'}
            control={<Radio />}
            label='Required'
            onChange={handleRadioChange}
          />
          <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
            Choosing an option for this group will be required in online booking
            and when booking an appointment through the calendar.
          </Body2>
          {optionalOrRequired === 'required' ? (
            <Grid container mt={2} justifyContent={'space-between'}>
              <Grid item lg={5}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Select at least
                </Body2>
                <InputText size='small' placeholder='1' />
              </Grid>
              <Grid item lg={5}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Select at most
                </Body2>
                <InputText size='small' placeholder='1' />
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                  mt={1}
                >
                  Leave blank fo no limit
                </Body2>
              </Grid>
            </Grid>
          ) : null}
          <FormControlLabel
            value={'optional'}
            control={<Radio />}
            label='Optional'
            onChange={handleRadioChange}
          />
          <Body2 sx={{ color: (theme) => theme.palette.text.secondary }}>
            An appointment can be booked without making a selection for this
            group.
          </Body2>
          {optionalOrRequired === 'optional' ? (
            <Grid container mt={2} justifyContent={'space-between'}>
              <Grid item lg={5}>
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                >
                  Select at most
                </Body2>
                <InputText size='small' placeholder='e.g. 3' />
                <Body2
                  sx={{
                    color: (theme: any) => theme.palette.text.primary,
                    fontWeight: 600,
                  }}
                  mb={1}
                  mt={1}
                >
                  Leave blank fo no limit
                </Body2>
              </Grid>
            </Grid>
          ) : null}
        </RadioGroup>
      </Grid>
      {!advanceShow ? (
        <Grid item mt={4}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.primary.main,
              fontWeight: 600,
              fontSize: '13px',
              cursor:  'pointer'
            }}
            mb={1}
            onClick={() => setAdvanceShow(!advanceShow)}
          >
            Advance Options
          </Body2>
        </Grid>
      ) : null}
      {advanceShow ? (
        <Grid container mt={4}>
          <Grid item lg={12} mb={4}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  checked={showOptionPrices}
                  onChange={() => setShowOptionPrices(!showOptionPrices)}
                  name='Show option prices in online booking'
                />
              }
              label={'Show option prices in online booking'}
            />
            <Body2
              ml={6}
              fontSize={13}
              fontWeight={500}
              sx={{ color: '#808080' }}
            >
              Option price changes (e.g. AED 20.00) will be shown next to the
              option names.
            </Body2>
          </Grid>
          <Grid item lg={12} mb={4}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  checked={showBasePrices}
                  onChange={() => setShowBasePrices(!showBasePrices)}
                  name='Show as base prices in online booking'
                />
              }
              label={'Show option prices in online booking'}
            />
            <Body2
              ml={6}
              fontSize={13}
              fontWeight={500}
              sx={{ color: '#808080' }}
            >
              The combined price for the service + option will be displayed
              (e.g. AED 80.00). only applies when this is the first option group
              for a service.
            </Body2>
          </Grid>
          <Grid item lg={12} mb={4}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  checked={showDurationChanges}
                  onChange={() => setShowDurationChanges(!showDurationChanges)}
                  name='Show duration changes in online booking'
                />
              }
              label={'Show duration changes in online booking'}
            />
            <Body2
              ml={6}
              fontSize={13}
              fontWeight={500}
              sx={{ color: '#808080' }}
            >
              Duration changes (e.g. 10 min) will be shown next to the option
              names.
            </Body2>
          </Grid>
          <Grid item lg={12} mb={4}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  checked={internalyOnly}
                  onChange={() => setInternalyOnly(!internalyOnly)}
                  name='Internal only'
                />
              }
              label={'Internal only'}
            />
            <Body2
              ml={6}
              fontSize={13}
              fontWeight={500}
              sx={{ color: '#808080' }}
            >
              when enabled, this group will not be visible to customers in
              online booking and other places. It will only be visible to
              employees.
            </Body2>
          </Grid>
          <Grid item lg={12} mb={4}>
            <FormControlLabel
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 500,
                },
              }}
              control={
                <Switch
                  checked={showIconOnCalendar}
                  onChange={() => setShowIconOnCalendar(!showIconOnCalendar)}
                  name='show icon on calendar when selected'
                />
              }
              label={'show icon on calendar when selected'}
            />
            <Body2
              ml={6}
              fontSize={13}
              fontWeight={500}
              sx={{ color: '#808080' }}
            >
              when enable, a icon will be shown on the calendar if an option
              from this group has been selected.
            </Body2>
          </Grid>
        </Grid>
      ) : null}
      <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
        <Button variant='outlined' onClick={() => navigate(-1)}>
          Cancel
        </Button>
        <Button
          sx={{ borderRadius: '10px !important', px: 4 }}
          variant='contained'
        >
          Create
        </Button>
      </Box>
      <NewOptionDrawer
        open={optionDrawer}
        onClose={() => setOptionDrawer(false)}
      />
    </Grid>
  );
};
