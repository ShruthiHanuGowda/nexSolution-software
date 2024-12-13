import { Body2, Box, Button, FormControlLabel, Switch } from '@flyksoft/design';
import { Grid } from '@flyksoft/design/components/importer';
import { InputText } from '@flyksoft/design/components/inputs/InputText/InputText';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { TrashSvg } from '@flyksoft/icons/svg/common/TrashSvg';
import { useTheme } from '@mui/system';
import { useFieldArray, useForm } from "react-hook-form";

export const FormMultipleChoices = ({ loading, onCancel, onChange,type,title }) => {
  const theme = useTheme();

  const form = useForm<any>({
    defaultValues: {
      options: [{
        option: "",
      }],
      label: "",
      type: type,
      required: false
    },
  });

  const { register, control, handleSubmit } = form;

  const { fields, append, remove } = useFieldArray({
    name: "options",
    control,
  });


  const onSubmit = (data) => {
    onChange({ ...data, options: data.options.map(item => item.option) })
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
                {title}
              </Body2>
            </Grid>
            <Grid item my={2}>
              <Body2 sx={{
                color: " #808080"
              }}
                fontWeight={500}
                fontSize={14}
              >
                A list of options will be displayed where multiple options can be selected.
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
                Field Label
              </Body2>
              <InputText
                {...register('label')}
                size='small'
                placeholder='Enter Label'
              />
            </Grid>
            <Grid item>
              {fields.map((field, index) => {
                return (
                  <Box>
                    <Body2
                      sx={{
                        color: (theme: any) => theme.palette.text.primary,
                        fontWeight: 600,
                        fontSize: 13,
                      }}
                      mt={2}
                      mb={1}
                    >
                      Option {index+1}
                    </Body2>
                    <Box sx={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }}>
                      <InputText
                        {...register(`options.${index}.option` as const)}
                        size='small'
                        placeholder='Enter option'
                      />
                      <TrashSvg onClick={() => remove(index)} style={{ marginLeft: '10px' }} />
                    </Box>
                  </Box>
                );
              })}
            </Grid>
            <Grid item>
              <Box onClick={() => append({ option: "" })} display='flex' sx={{ mt: 3, alignItem: 'center' }} flexDirection='row'>
                <AddSquare
                  style={{ cursor: 'pointer', width: '15px', height: '15px' }}
                />{' '}
                <Body2
                  alignItems='center'
                  justifyContent='center'
                  display='flex'
                  sx={{
                    ml: 1,
                    color: (theme: any) => theme.palette.primary.main,
                    cursor: 'pointer',
                  }}
                >
                  Add Option
                </Body2>
              </Box>
            </Grid>
            <Grid mt={2} item sx={{ display: 'flex', flexDirection: 'column' }}>
              <FormControlLabel
                sx={{
                  '& .MuiTypography-root': {
                    fontSize: '14px',
                    fontWeight: 600,
                  },
                }}
                control={<Switch size='medium' {...register('required')} />}
                label='Require this field'
              />
            </Grid>
            <Grid item>
              <Box sx={{ display: 'flex', justifyContent: 'end', gap: 2, py: 4 }}>
                <Button variant='outlined' type='button' sx={{ borderRadius: '10px !important', px: 4 }} onClick={onCancel}>Cancel</Button>
                <Button
                  sx={{ borderRadius: '10px !important', px: 4 }}
                  variant='contained'
                  // onClick={handleClick}
                  loading={loading}
                  disabled={loading}
                  type='submit'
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
