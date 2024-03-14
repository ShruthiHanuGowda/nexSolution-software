import { Body2, InputText } from "@flyksoft/design/components";
import { Button } from "@flyksoft/design/components";
import { Grid, Box } from '@flyksoft/design/components/importer';

export const InfoGetter = (props: { title: string, inputPlaceHolder: string, buttonText: string, onClick: () => void }) => {
  return (
    <Grid
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        backgroundColor: (theme: any) => theme.palette.background.paper,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        minWidth: '350px',
        minHeight: '250px',
      }}
      p={2}
      mt={2}
      onClick={() => console.log('hi')}
    >
      <Body2 p={2} fontSize={20} fontWeight={600}>
        Clock In/ Clock Out
      </Body2>
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', margin: '0rem 5rem' }}>
        <InputText sx={{ margin: '1rem 5rem', marginBottom: '2rem' }} size='small' placeholder='Enter your pin' />
        <Button
          sx={{
            borderRadius: (theme) => theme.spacing(1.5),
            p: 0.5,
            py: 1.2,
            mt: 0,
            mb: 3,
            fontSize: '14px !important',
          }}
          variant='contained'
          size='small'
          fullWidth
          onClick={() => console.log('hi')}
        >
          Next
        </Button>
      </Box>
    </Grid>
  )
}