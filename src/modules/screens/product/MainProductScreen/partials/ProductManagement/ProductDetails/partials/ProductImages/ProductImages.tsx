import { Box } from '@flyksoft/design/components';
import { Card, CardMedia } from '@mui/material';
import ImageSan from '../../../../../../../../../../public/sanya.jpg';

export const ProductImages = () => {
  return (
    <Box m={2}>
      <CardMedia
        sx={{
          borderRadius: (theme: any) => theme.spacing(2.5),
          border: (theme: any) => `1px solid ${theme.palette.grey[200]}`,
          width : '100px',
          height: '100px'
        }}
        component='img'
        image='../../../../../../../../../../public/sanya.jpg'
        alt='Your Image'
      />
    </Box>
  );
};
