import { Body2, InputText } from "@flyksoft/design/components";
import { Button } from "@flyksoft/design/components";
import { Grid, Box } from '@flyksoft/design/components/importer';

export const Approval = (props: { title: string, inputPlaceHolder: string, buttonText: string, onClick: () => void }) => {
  return (
    <Grid
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        backgroundColor: (theme: any) => theme.palette.background.paper,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        flexDirection: 'column',
        minWidth: '550px',
        minHeight: '250px',
      }}
      p={2}
      mt={2}
      onClick={() => console.log('hi')}
    >
      <Body2 p={2} fontSize={20} fontWeight={600}>
        Hello, Saniya-V!
      </Body2>
      <Body2 mt={2} mb={8}>You're clocked in since 3:36 PM.</Body2>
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
        Ok
      </Button>
    </Grid>
  )
}