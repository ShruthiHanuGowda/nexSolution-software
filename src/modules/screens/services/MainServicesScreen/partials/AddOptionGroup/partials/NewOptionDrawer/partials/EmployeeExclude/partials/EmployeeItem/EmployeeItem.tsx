import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';

export const EmployeeItem = () => {
  return (
    <Grid
      p={2}
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
      }}
      container
      direction='row'
      justifyContent='space-between'
    >
      <Grid
        item
        sx={{
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
        }}
        direction='row'
      >
        {/* <img
          style={{ width: '20px', height: '20px' }}
          src={require('../../../../../../../../../../../../../src/sanya.jpg')}
          alt='sanya'
        /> */}
        <div
          style={{
            width: 40,
            height: 40,
            backgroundColor: 'black',
            borderRadius: '100px ',
          }}
        ></div>
        <Body2 ml={1}>Timi-Mose</Body2>
      </Grid>
      <Grid item lg={2} justifyContent="center" alignItems="center">
        <DeleteSvg />
      </Grid>
    </Grid>
  );
};
