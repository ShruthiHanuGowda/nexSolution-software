import react from 'react';
import {
  Button,
  Box,
  Grid,
  Body2
} from '@flyksoft/design/components';
import SurveyPhoto from '../../../../../../../../../../../../../public/SurveyPhoto.jpg';

interface IPhotoProps {
  src: string;
  handleDelete: (link: string) => void;
}

export const Photo: React.FC<IPhotoProps> = (props) => {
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
        src={props.src}
        style={{
          width: '100%',
          height: '100%',
          objectFit: "containe"
        }}
      />
      <Body2 onClick={() => props.handleDelete(props.src)} sx={{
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