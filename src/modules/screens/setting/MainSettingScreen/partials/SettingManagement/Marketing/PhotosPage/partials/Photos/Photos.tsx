import {
  Button,
  Box,
  Grid
} from '@flyksoft/design/components';
import { AddBottomButton } from '@flyksoft/modules/Components';
import { Photo } from './partials/Photo/Photo';
export const Photos = () => {
  return (
    <Grid container
      sx={{
        backgroundColor: (theme: any) => theme.palette.grey[100],
        overflow: 'hidden',
        mr: { lg: 3, xs: 2 },
        ml: { lg: 3, xs: 2 },
        width: 'auto',
      }}>
      <Grid mt={2} container gap={2}>
        {[1, 2].map(() => {
          return <Photo />
        })}
      </Grid>
      <Grid lg={12} my={2} item sx={{ display: 'flex', flexDirection: 'row', justifyContent: 'end' }}>
        <AddBottomButton onclick={() => console.log('hi')} />
      </Grid>
    </Grid>
  )
}