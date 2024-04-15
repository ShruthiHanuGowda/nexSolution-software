import { Body2, InputText } from "@flyksoft/design/components";
import { Button } from "@flyksoft/design/components";
import { Grid, Box } from '@flyksoft/design/components/importer';
import { EditSvg } from "@flyksoft/icons/svg";

export const CheckIn = (props: { title: string, inputPlaceHolder: string, buttonText: string, onClick: () => void, onBack: () => {} }) => {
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
      onClick={() => console.log('')}
    >
      <Body2 p={2} fontSize={20} fontWeight={600}>
        Hello, Saniya-V!
      </Body2>
      <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center', flexDirection: 'column', margin: '0rem 1rem' }}>
        <Body2 mb={2}>You're clocked in since 3:36 PM.</Body2>
        <Box mt={4} sx={{ width: '330px', display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-around' }}>
          <Button
            sx={{
              borderRadius: (theme) => theme.spacing(1.5),
              backgroundColor: (theme: any) => theme.palette.background.paper,
              border: (theme: any) =>
                `1px solid ${theme.palette.grey[400]} !important`,
              color: 'black !important',
              p: 1,
              py: 1,
              pl: 2,
              pr: 2,
              fontSize: '16px !important',
              width: '150px'
            }}
            variant='outlined'
            size='small'
            onClick={() => props.onBack()}
          >
            Back
          </Button>
          <Button
            sx={{
              borderRadius: (theme) => theme.spacing(1.5),
              p: 0.5,
              py: 1.2,
              mt: 0,
              fontSize: '14px !important',
              width: '150px',
            }}
            variant='contained'
            size='small'
            onClick={() => props.onClick()}
          >
            Clock out
          </Button>
        </Box>
      </Box>
    </Grid >
  )
}