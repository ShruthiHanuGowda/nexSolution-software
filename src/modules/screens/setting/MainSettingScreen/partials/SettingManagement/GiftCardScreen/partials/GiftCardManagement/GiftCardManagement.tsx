import { Grid } from '@flyksoft/design/components/importer';

export const GiftCardManagement = (props: any) => {
  return (
    <Grid item lg={12} direction='row'>
      {props.outlet}
    </Grid>
  );
};
