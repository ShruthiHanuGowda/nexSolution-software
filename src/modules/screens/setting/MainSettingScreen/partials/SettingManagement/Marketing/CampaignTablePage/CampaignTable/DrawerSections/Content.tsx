import {
  Grid,
} from '@flyksoft/design';
import SalonImage from '../../../../../../../../../../../public/SalonImage.jpg'
import { Message } from '@flyksoft/modules/Components/Message/Message';

export const ContentDrawer = (props: { type: string }) => {
  return (
    <Grid sx={{
      width: '100%'
    }} onClick={() => console.log('sdfs')}>
      {
        props.type === 'email' ? <img
          src={SalonImage}
          style={{
            width: '100%',
            objectFit: "containe"
          }}
        /> : <Message text="some example test some example test some example test some example test some example test  some example test" />
      }

    </Grid>
  )
} 