import {
  Body2,
  InputText,
  MenuItem,
  Select
} from '@flyksoft/design/components';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { AddSquare } from '@flyksoft/icons/svg';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { MenuMultipleChoiceGrouped } from '@flyksoft/modules/Components/MenuMultipleChoiceGrouped/MenuMultipleChoiceGrouped';
import { useGetServicesQuery } from 'apis';
import { useRef, useState } from 'react';
import { IOption } from 'types/menuGroupTypes';
export const GetServiceTier = () => {
  const [tiers, setTiers] = useState([{ id: 1 }]);
  const [service, setService] = useState('');
  const boxRef = useRef(null);
  const { data: Services, isLoading: getServicesLoading } =
    useGetServicesQuery();
  console.log('service: ', service)
  const handleServiceChange = (value: IOption, serviceMemberId: string) => {

  };
  return (
    <Grid container mb={2} justifyContent={"flex-start"}>
      {
        tiers.map((tier) => {
          return (
            <Grid container ml={8} mt={4}>
              <Grid lg={2} item mr={2} >
                <Body2 fontWeight={500} fontSize={13}>
                  Points
                </Body2>
                <InputText placeholder='e.g 100' sx={{
                  width: '100%',
                  '& .MuiInputBase-root': {
                    backgroundColor: (theme) => theme.palette.background.paper,
                    boxShadow: (theme) => theme.shadows[11],
                    '& input ': {
                      padding: '8px 16px',
                    },
                  },
                }} />
              </Grid>
              <Grid lg={8} item ref={boxRef}>
                <Body2 fontWeight={500} fontSize={13}>
                  Service
                </Body2>
                {true && < Select
                  onChange={(value) => { console.log('value: ', value); setService(value) }}
                  value={service}
                  placeholder="Select service"
                  fullWidth
                >
                  {[
                    { value: 'Select service', lable: 'Select service' },
                    { value: 'Select service2', lable: 'Select service2' },
                  ].map((i) => (
                    <MenuItem value={i.value}>{i.lable}</MenuItem>
                  ))}
                </Select>}
                {service === 'Select service' &&
                  <Box mt={-8}>
                    <MenuMultipleChoiceGrouped
                      id='menu multipel addpackage section'
                      handleClose={() => setService('')}
                      boxRef={boxRef}
                      handleChange={(val: IOption) =>
                        handleServiceChange(val, '')
                      }
                      selected={[]}
                      options={Services?.results}
                    />
                  </Box>
                }
              </Grid>
            </Grid>
          )
        })
      }
      <Box ml={8} mt={3}>
        <ClickText
          ClickIcon={<AddSquare />}
          text='Add tier'
          onClick={() => setTiers([...tiers, { id: tiers.length + 1 }])}
        />
      </Box>
    </Grid >
  )
} 