import { useState } from 'react';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid, Switch } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/system';
import { Select } from '@flyksoft/design/components/inputs/Select/Select';
import { MenuItem } from '@flyksoft/design/components/importer';
import { FormControlLabel } from '@flyksoft/design/components/importer';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import { Box } from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import RadioGroup from '@mui/material/RadioGroup';
import { useNavigate } from 'react-router-dom';

export const AddResourceRequirement = () => {
  const [group, setGroup] = useState<string | null>(
    'Select group to get started'
  );
  const [resourceType, setResourceType] = useState<string>('');
  function handleResourceTypeRadioChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    setResourceType((event.target as HTMLInputElement).value);
  }

  const theme = useTheme();
  const navigate = useNavigate();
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
        <Body2 fontWeight={600} fontSize={20} mt={2}>
          Add required resources
        </Body2>
      </Grid>
      <Grid>
        <Body2 fontWeight={600} sx={{ color: '#808080' }} fontSize={15} mt={3}>
          If this service requires resources, add them here. Start by selecting
          the group and limit it further to specific resources if needed.
        </Body2>
      </Grid>
      <Grid item>
        {/* <Body2 fontWeight={600} fontSize={15} mt={3} mb={2}>No resource groups are available to add to this service.</Body2> */}
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 500,
            fontSize: '13px',
          }}
          mb={1}
          mt={2}
        >
          Resource Group
        </Body2>
        <Select
          onChange={(value) => {
            setGroup(value);
          }}
          value={group}
          fullWidth
          sx={{
            marginBottom: '10px',
          }}
        >
          {[
            {
              value: 'Select group to get started',
              lable: 'Select group to get started',
            },
            { value: 'room VIP', lable: 'room VIP' },
            { value: 'group two', lable: 'group two' },
            { value: 'group three', lable: 'group three' },
          ].map((i) => (
            <MenuItem value={i.value}>{i.lable}</MenuItem>
          ))}
        </Select>
      </Grid>
      {group !== 'Select group to get started' && (
        <Grid item>
          {' '}
          <Body2
            sx={{
              color: '#000000',
              fontWeight: 500,
              fontSize: '13px',
            }}
            mb={2}
            mt={2}
          >
            Which resources can be used for this service?
          </Body2>
          <RadioGroup
            aria-labelledby='demo-controlled-radio-buttons-group'
            name='controlled-radio-buttons-group'
            value={resourceType}
            onChange={handleResourceTypeRadioChange}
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
              value={'all'}
              control={<Radio />}
              label='All resources'
            />
            <Body2
              sx={{
                color: '#808080',
                fontWeight: 600,
                pb: 1,
              }}
              ml={5}
            >
              All resources of this group can be used for this service.
            </Body2>
            <FormControlLabel
              value={'repeating'}
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
                marginLeft: '8px',
              }}
              control={<Radio />}
              label='Repeating this time block'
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
          {resourceType === 'repeating' && (
            <FormControlLabel
              value={'vip1'}
              sx={{
                '& .MuiTypography-root': {
                  fontSize: '14px',
                  fontWeight: 600,
                },
                marginLeft: '30px',
                marginTop : '20px'
              }}
              control={<Switch />}
              label='VIP1'
            />
          )}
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
        </Grid>
      )}
    </Grid>
  );
};
