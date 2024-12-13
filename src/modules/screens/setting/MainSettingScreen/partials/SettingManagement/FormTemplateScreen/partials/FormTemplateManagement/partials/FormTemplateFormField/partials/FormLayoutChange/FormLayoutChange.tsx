import { Body2, Box, Button } from '@flyksoft/design';
import { Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { useTheme } from '@mui/system';
import { useForm } from "react-hook-form";


export const FormLayoutChange = ({ loading, onCancel, onChange }) => {
  const theme = useTheme();

  const form = useForm<any>({
    defaultValues: {
      type: 'layout',
      label: "",
    },
  });

  const { register, handleSubmit } = form;

  const onSubmit = (data) => {
    onChange(data)
  }

  return (
    <>
      <Grid container direction='column' lg={10}>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid
            container
            p={3}
            sx={{
              borderRadius: (theme: any) => theme.spacing(2.5),
              border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
              backgroundColor: (theme: any) => theme.palette.background.paper,
              width: '550px',
              [theme.breakpoints.down('sm')]: {
                width: 'auto',
              },
            }}
            direction='column'
            mb={20}
          >
            <Grid item my={2}>
              <Body2 fontSize={16} fontWeight={600}>
                Layout - Section Title
              </Body2>
            </Grid>
            <Grid item my={2}>
              <Body2 sx={{ color: "#808080" }} fontWeight={500} fontSize={14}>
                Displays a title that can be used to visually separate different sections of the form.
              </Body2>
            </Grid>
            <Grid item my={2}>
              <Body2
                sx={{
                  color: (theme: any) => theme.palette.text.primary,
                  fontWeight: 600,
                  fontSize: 13,
                }}
                mb={1}
              >
                Section title
              </Body2>
              <InputText
                {...register('label')}
                size='small'
                placeholder='Enter section title'
              />
            </Grid>
            <Grid item>
              <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
                <Button
                  variant='outlined'
                  onClick={onCancel}
                  sx={{ borderRadius: '10px !important', px: 4 }}>Cancel</Button>
                <Button
                  sx={{ borderRadius: '10px !important', px: 4 }}
                  variant='contained'
                  type='submit'
                  loading={loading}
                  disabled={loading}
                >
                  Save
                </Button>
              </Box>
            </Grid>
          </Grid>
        </form>
      </Grid>
    </>
  );
};
