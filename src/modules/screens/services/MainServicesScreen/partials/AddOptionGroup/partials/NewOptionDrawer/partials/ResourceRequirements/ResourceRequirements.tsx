import { useState } from 'react';
import { useAtom } from 'jotai';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid, MenuItem } from '@flyksoft/design/components/importer';
import { Select } from '@flyksoft/design/components/inputs/Select/Select';

import { optionServiceAtom } from '../../../..';

export const ResourceRequirements = (props: any) => {
  const { resourceReq } = props;
  const [resourceGroup, setResourceGroup] = useState<string>('');
  const [newOption, setNewOption] = useAtom(optionServiceAtom);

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
              Increase Price by
            </Body2>
            <Select
              onChange={(value) => {
                setResourceGroup(value);
              }}
              defaultValue='Select group to get started '
            >
              {[
                { value: 'group one', lable: 'group one' },
                { value: 'group two', lable: 'group two' },
                { value: 'group three', lable: 'group three' },
              ].map((i) => (
                <MenuItem value={i.value}>{i.lable}</MenuItem>
              ))}
            </Select>
          </Grid>
        </Grid>
      ) : null}
    </>
  );
};
