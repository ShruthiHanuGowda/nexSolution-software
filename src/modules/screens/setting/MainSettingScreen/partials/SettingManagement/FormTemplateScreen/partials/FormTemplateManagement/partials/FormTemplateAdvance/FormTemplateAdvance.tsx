import { Grid } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components';
import { useTheme } from '@mui/system';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg/common/EditSvg';
import { Box } from '@flyksoft/design/components/importer';
import { FormControlLabel, Radio, Switch } from '@flyksoft/design/components';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';

export const FormTemplateAdvance = (props: any) => {
  const theme = useTheme();

  return (
    <Grid container lg={10} sx={{ width: '100%' }}>
      <Grid
        item
        p={2}
        lg={11}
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
        mt={4}
      >
        <Grid container justifyContent='space-between' alignItems='center'>
          <Body2 fontWeight={600} fontSize={20}>
            Confirmation Message
          </Body2>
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
            }}
            variant='outlined'
            size='small'
            startIcon={<EditSvg />}
            onClick={() => props.setEditMode(true)}
          >
            Edit
          </Button>
        </Grid>
        <Grid item>
          <Body2
            mt={3}
            sx={{ color: '#808080' }}
            fontSize={14}
            fontWeight={500}
          >
            Optionally display a custom message on the confirmation screen that
            is visible after somebody successfully submitted the form.
          </Body2>
        </Grid>
        <Grid mt={4} item>
          <Body2 fontWeight={600} fontSize={16} sx={{ color: '#808080' }}>
            Custom confirmation message
          </Body2>
        </Grid>
        <Grid mt={2} item>
            <Body2>
              -
            </Body2>
        </Grid>
      </Grid>
    </Grid>
  );
};
