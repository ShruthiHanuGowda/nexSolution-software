import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { Box } from '@flyksoft/design/components/importer';

export const EmployeeExclude = (props: any) => {
  const { someEmployee } = props;
  return (
    <>
      {someEmployee ? (
        <Grid container direction='column'>
          <Box
            display='flex'
            sx={{
              mt: 1,
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
            flexDirection='row'
          >
            <AddSquare
              style={{ cursor: 'pointer', width: '14px', height: '14px' }}
              onClick={() => console.log('ads')}
            />{' '}
            <Body2
              alignItems='center'
              justifyContent='center'
              display='flex'
              fontSize={14}
              fontWeight={400}
              sx={{
                ml: 1,
                color: (theme: any) => theme.palette.primary.main,
                cursor: 'pointer',
              }}
              onClick={() => console.log('sdf')}
            >
              Select employee to exclude
            </Body2>
          </Box>
        </Grid>
      ) : null}
    </>
  );
};
