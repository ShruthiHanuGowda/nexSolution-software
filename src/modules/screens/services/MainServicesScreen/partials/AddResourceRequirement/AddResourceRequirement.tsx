import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useParams } from 'react-router-dom';
import RadioGroup from '@mui/material/RadioGroup';
import { useTheme } from '@mui/system';
import {
  useGetResourceGroupItems,
  useGetResourcesGroups,
  useUpdateServiceResource,
} from 'apis/Resource/resourseApi';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import {
  Box,
  FormControlLabel,
  Grid,
  MenuItem,
  Switch,
} from '@flyksoft/design/components/importer';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { Radio } from '@flyksoft/design/components/inputs/Radio/Radio';
import { Select } from '@flyksoft/design/components/inputs/Select/Select';

const AddResourceRequirement = () => {
  const [group, setGroup] = useState<string | null>(
    'Select group to get started'
  );
  const [groupId, setGroupId] = useState<string | null>(null);
  const [activeResources, setActiveResources] = useState<string[]>([]);
  const [resourceType, setResourceType] = useState<string>('');
  function handleResourceTypeRadioChange(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    setResourceType((event.target as HTMLInputElement).value);
  }

  const theme = useTheme();
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const { data: resourcesGroups } = useGetResourcesGroups();
  const { data: resourcesGroupsItems } = useGetResourceGroupItems(groupId);
  const updateServiceResources = useUpdateServiceResource();

  const handleSubmit = () => {
    updateServiceResources({
      serviceId: id,
      newResource: {
        resourceGroups: {
          group: groupId,
          type: 'all',
          resources: activeResources,
        },
      },
    });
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
        <Body2 fontWeight={600} fontSize={20} mt={2}>
          {t('Add required resources')}
        </Body2>
      </Grid>
      <Grid>
        <Body2 fontWeight={500} sx={{ color: '#808080' }} fontSize={15} mt={3}>
          {t(
            'If this service requires resources, add them here. Start by selecting the group and limit it further to specific resources if needed.'
          )}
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
          {t('Resource Group')}
        </Body2>
        <Select
          onChange={(value) => {
            const selectedItem = resourcesGroups?.results?.find(
              (item) => item.name === value
            );
            setGroup(selectedItem?.name || null);
            setGroupId(selectedItem?.id || null);
          }}
          value={group}
          fullWidth
          sx={{
            marginBottom: '10px',
          }}
        >
          {resourcesGroups?.results?.map((item) => (
            <MenuItem value={item.name}>{item.name}</MenuItem>
          ))}
        </Select>
      </Grid>
      {groupId && (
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
            {t('Which resources can be used for this service?')}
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
              label={t('All resources')}
            />
            <Body2
              sx={{
                color: '#808080',
                fontWeight: 600,
                pb: 1,
              }}
              ml={5}
            >
              {t('All resources of this group can be used for this service.')}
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
              label={t('Repeating this time block')}
            />
            <Body2
              sx={{
                color: '#808080',
                fontWeight: 600,
                pb: 1,
              }}
              ml={5}
            >
              {t('Select the resources that can be used for this service.')}
            </Body2>
          </RadioGroup>
          {resourceType === 'repeating' &&
            resourcesGroupsItems?.results?.map((resource) => (
              <FormControlLabel
                value={resource.name}
                sx={{
                  '& .MuiTypography-root': {
                    fontSize: '14px',
                    fontWeight: 600,
                  },
                  marginLeft: '30px',
                  marginTop: '20px',
                }}
                control={
                  <Switch
                    checked={activeResources.includes(resource.id)}
                    onChange={() => {
                      if (activeResources.includes(resource.id)) {
                        // If the resource is currently active, remove it from the array
                        setActiveResources(
                          activeResources.filter((id) => id !== resource.id)
                        );
                      } else {
                        // If the resource is currently inactive, add it to the array
                        setActiveResources([...activeResources, resource.id]);
                      }
                    }}
                  />
                }
                label={resource.name}
              />
            ))}
          <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
            <Button variant='outlined' onClick={() => navigate(-1)}>
              {t('Cancel')}
            </Button>
            <Button sx={{ px: 4 }} variant='contained' onClick={handleSubmit}>
              {t('Create')}
            </Button>
          </Box>
        </Grid>
      )}
    </Grid>
  );
};
export default AddResourceRequirement
