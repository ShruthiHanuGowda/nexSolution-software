import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { Box } from '@flyksoft/design/components/importer';
import { Autocomplete } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { EmployeeItem } from './partials/EmployeeItem/EmployeeItem';

export const EmployeeExclude = (props: any) => {
  const { someEmployee } = props;
  const employeesList = [
    { label: 'sanyia-V', year: 1994 },
    { label: 'Tini-Mose', year: 1972 },
    { label: 'Tina-Sam', year: 1974 },
  ];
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
          <Grid item>
            {someEmployee && (
              <Autocomplete
                disablePortal
                id='combo-box-demo'
                options={employeesList}
                sx={{ width: 300 }}
                renderInput={(params) => (
                  <InputText
                    {...params}
                    placeholder='Search services...'
                    sx={{
                      '& .MuiAutocomplete-endAdornment': {
                        display: 'none',
                      },
                    }}
                    label='Movie'
                  />
                )}
              />
            )}
            <Grid mt={4}>
              <EmployeeItem />
            </Grid>
            .
          </Grid>
        </Grid>
      ) : null}
    </>
  );
};
