import {
  Body2,
  Box,
  ButtonBase,
  Drawer,
  Subtitle2,
  Grid,
  Tab,
  Tabs,
  Button
} from '@flyksoft/design';
import SalonImage from '../../../../../../../../../../../public/SalonImage.jpg'

export const ContentDrawer = () => {

  return (
    <Grid sx={{
      width: '100%'
    }} onClick={() => console.log('sdfs')}>
      <img
        src={SalonImage}
        style={{
          width: '100%',
          objectFit: "containe"
        }}
      />
    </Grid>
  )
} 