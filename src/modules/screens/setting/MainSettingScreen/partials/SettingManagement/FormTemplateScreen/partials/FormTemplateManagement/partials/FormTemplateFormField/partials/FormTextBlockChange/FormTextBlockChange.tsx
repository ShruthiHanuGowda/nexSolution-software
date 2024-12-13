import { Body2, Box, Button } from '@flyksoft/design';
import { Grid } from '@flyksoft/design/components/importer';
import { WYSEditor } from '@flyksoft/modules/Components/WYSEditor/WYSEditor';
import { useTheme } from '@mui/system';
import { useForm } from "react-hook-form";

export const FormTextBlock = ({ loading, onCancel, onChange }) => {
  const theme = useTheme();

  const form = useForm<any>({
    defaultValues: {
      type: 'layoutTextBlock',
      text: "",
    },
  });
  const { handleSubmit, setValue } = form;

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
                Layout - Text Block
              </Body2>
            </Grid>
            <Grid item my={2}>
              <Body2 sx={{ color: "#808080" }} fontWeight={500} fontSize={14}>
                Displays a text block, that can be used for explanations or instructions.
              </Body2>
            </Grid>
            <Grid item my={2}>
              <WYSEditor value={""} onChange={(e) => setValue('text', e)} placeholder={""} />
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
