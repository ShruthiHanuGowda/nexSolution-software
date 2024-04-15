import { useState, useRef } from 'react'
import { Grid, Box } from '@flyksoft/design/components/importer';
import {
  InputText,
  Button,
  MenuItem,
  Select,
} from '@flyksoft/design/components';
import { ClickText } from '@flyksoft/modules/Components/ClickText';
import { Body2 } from '@flyksoft/design/components';
import { AddSquare } from '@flyksoft/icons/svg';
import { MenuGrouped } from '@flyksoft/modules/Components/MenuGrouped/MenuGrouped';
import { MenueListGroupedWithSearch } from '@flyksoft/modules/Components/MenueListGroupedWithSearch/MenueListGroupedWithSearch';
export const GetServiceTier = () => {
  const [tiers, setTiers] = useState([{ id: 1 }]);
  const [service, setService] = useState('');
  const boxRef = useRef(null);
  console.log('service: ', service)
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
                    <MenueListGroupedWithSearch
                      handleClose={() => setService('')}
                      boxRef={boxRef}
                      value={''}
                      handleClick={(value: string) => { }}
                      items={[{ value: { title: 'Nails', sub: '30AED' }, disabled: true }, { value: { title: 'Medicure', sub: '50AED' }, disabled: false }, { value: { title: 'Pedicure', sub: '300AED' }, disabled: false }]}
                      menuId="idiid"
                      searchBar={true}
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