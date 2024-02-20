import { Grid } from '@flyksoft/design/components/importer';
import { Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';

export const NewAddressForm = () => {
  return (
    <>
      <Grid mt={2} item sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Box>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            First Name
          </Body2>
          <InputText
            value={''}
            onChange={(e) => console.log(e.target.value)}
            size='small'
            placeholder='Enter first name'
          />
        </Box>
        <Box>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            Last Name
          </Body2>
          <InputText
            value={''}
            onChange={(e) => console.log(e.target.value)}
            size='small'
            placeholder='Enter last name'
          />
        </Box>
      </Grid>
      <Grid item mt={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Address
        </Body2>
        <InputText
          value={''}
          onChange={(e) => console.log(e.target.value)}
          size='medium'
          placeholder='Enter address'
        />
      </Grid>
      <Grid item mt={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Email
        </Body2>
        <InputText
          value={''}
          onChange={(e) => console.log(e.target.value)}
          size='small'
          placeholder='Enter the Email'
        />
      </Grid>
      <Grid item mt={2}>
        <Body2
          sx={{
            color: (theme: any) => theme.palette.text.primary,
            fontWeight: 600,
          }}
          mb={1}
        >
          Phone Number
        </Body2>
        <InputText
          value={''}
          onChange={(e) => console.log(e.target.value)}
          size='small'
          placeholder='Enter the Phone Number'
        />
      </Grid>
    </>
  );
};
