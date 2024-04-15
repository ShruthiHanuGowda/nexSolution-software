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

export const GetDiscoverTier = () => {
  const [tiers, setTiers] = useState([{ id: 1 }]);
  return (
    <Grid container mb={2} justifyContent={"flex-start"}>
      {
        tiers.map((tier) => {
          return (
            <Grid container ml={8} mt={4}>
              <Grid lg={5} item mr={2} >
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
              <Grid lg={5} item >
                <Body2 fontWeight={500} fontSize={13}>
                  Discount
                </Body2>
                <InputText placeholder='e.g. 10%' sx={{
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