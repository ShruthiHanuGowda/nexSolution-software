import {
  Button,
  Box,
  Grid,
  Body2
} from '@flyksoft/design/components';
import SurveyPhoto from '../../../../../../../../../../../../../public/SurveyPhoto.jpg';

export const Photo = () => {
  return (
    <Grid
      item
      lg={2}
      sx={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
      }}>
      <img
        src={SurveyPhoto}
        style={{
          width: '100%',
          objectFit: "containe"
        }}
      />
      <Body2 sx={{
        color: 'background: #5546A0;',
        borderBottom: '1px solid #5546A0;',
        width: 'fit-content',
        cursor: 'pointer'
      }}>
        Remove
      </Body2>
    </Grid>
  )
} 