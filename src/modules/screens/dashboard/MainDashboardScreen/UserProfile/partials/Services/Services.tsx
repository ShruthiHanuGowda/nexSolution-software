import { useState } from 'react';
import { Grid } from '@flyksoft/design/components/importer';
import { useTheme } from '@mui/material';
import {
  Body2,
} from '@flyksoft/design';
import { Service } from './partials/Service/Service';

export const Services = () => {
  const theme = useTheme();
  const [services, setSerivices] = useState([
    { id: 1, active: false, name: 'Manicure' },
    { id: 2, active: false, name: 'Short Cut' },
  ])
  const handleServiceActivate = (id: number) => {
    setSerivices(prevState => prevState.map((item) => {
      if (item.id === id) { return { ...item, active: !item.active } } else {
        return item
      }
    }))
  }

  const handleSelectAll = () => {
    setSerivices((prevState) => prevState.map(item => ({ ...item, active: true })))
  }

  return (
    <Grid container>
      <Grid
        item
        sx={{
          display: "flex",
          flexDirection: 'row',
          justifyContent: 'space-between',
          width: '100%',
        }}>
        <Body2 fontSize={16} fontWeight={600}>
          Haircuts
        </Body2>
        <Body2
          onClick={() => handleSelectAll()}
          fontSize={14}
          fontWeight={600}
          sx={{ color: '#5546A0', cursor: 'pointer' }}
        >
          Enable All
        </Body2>
      </Grid>
      {
        services.map((service) => {
          return (
            <Service
              onActive={(id) => handleServiceActivate(id)} service={service} />
          )
        })
      }
    </Grid>
  )
}