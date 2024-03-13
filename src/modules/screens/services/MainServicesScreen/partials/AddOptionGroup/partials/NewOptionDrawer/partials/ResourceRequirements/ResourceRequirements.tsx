import { useState } from 'react';
import { useGetResourcesGroups } from 'apis/Resource/resourseApi';
import { useAtom } from 'jotai';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid, MenuItem } from '@flyksoft/design/components/importer';
import { Select } from '@flyksoft/design/components/inputs/Select/Select';
import { BRANCH_ID } from '@flyksoft/helpers/constants';

import { optionServiceAtom } from '../../../..';

export const ResourceRequirements = (props: any) => {
  const { resourceReq } = props;
  // const [resourceGroup, setResourceGroup] = useState<string>('');
  const [group, setGroup] = useState<string | null>(
    'Select group to get started'
  );
  const [newOption, setNewOption] = useAtom(optionServiceAtom);
  const { data: resourcesGroups } = useGetResourcesGroups(BRANCH_ID);
  console.log('newOption', newOption);
  return (
    <>
      {resourceReq ? (
        <Grid container direction='column'>
          <Grid item mt={2} ml={5}>
            <Body2
              sx={{
                color: '#808080',
                fontWeight: 400,
                fontSize: 12,
                maxWidth: '350px',
              }}
              mb={1}
            >
              When an option requires a resource. The resource will be booked
              for the entire service duration.
            </Body2>
          </Grid>
          <Grid item lg={12} ml={5} mt={4}>
            <Body2
              sx={{
                color: '#101010',
                fontWeight: 500,
              }}
              mb={1}
            >
              Resource Group
            </Body2>
            <Select
              onChange={(value) => {
                const selectedItem = resourcesGroups?.results?.find(
                  (item) => item.name === value
                );
                setGroup(selectedItem?.name || null);
                setNewOption((prevOption) => ({
                  ...prevOption,
                  options: prevOption.options.map((option, index) =>
                    index === 0
                      ? {
                          ...option,
                          addAResource: {
                            isActive: true,
                            resourceGroup: [
                              ...prevOption.options[0].addAResource
                                .resourceGroup,
                              selectedItem?.id,
                            ],
                          },
                        }
                      : option
                  ),
                }));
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
        </Grid>
      ) : null}
    </>
  );
};
