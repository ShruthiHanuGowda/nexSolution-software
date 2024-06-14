import { Grid } from '@flyksoft/design';
import { Message } from '@flyksoft/modules/Components/Message/Message';

import SalonImage from '../../../../../../../../../../../public/SalonImage.jpg';

interface IContentDrawerProps {
  type: string;
  content: string;
}

export const ContentDrawer: React.FC<IContentDrawerProps> = (props) => {
  return (
    <Grid
      sx={{
        width: '100%',
      }}
      onClick={() => console.log('sdfs')}
    >
      {props?.type === 'email' ? (
        <img
          src={SalonImage}
          style={{
            width: '100%',
            objectFit: 'containe',
          }}
        />
      ) : (
        <Message text={props?.content} />
      )}
    </Grid>
  );
};
