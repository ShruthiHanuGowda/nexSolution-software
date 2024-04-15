import { Grid, ButtonBase } from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import BeautyClinicImage from '../../../../../../../../../../../public/BeautyClinic.jpg';
import { Button } from '@flyksoft/design';
export const TemplateModal = (props: {
  onClose: () => void;
}) => {
  return (
    <>
      <Grid
        sx={{
          position: 'absolute' as const,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 870,
          backgroundColor: '#101010CC',
          bgcolor: 'background.paper',
          borderRadius: (theme) => theme.spacing(3.5),
          boxShadow: 24,
          p: 4,
          pb: 10,
        }}
        container
        direction={"column"}
      >
        <Grid
          item
        >
          <ButtonBase sx={{
            position: 'absolute',
            top: '1rem',
            right: '2rem'
          }}
            onClick={() => props.onClose()}
          >
            <CloseSvg />
          </ButtonBase>
        </Grid>
        <Grid lg={12} sx={{ height: '30rem', textAlign: 'center' }} item>
          <img
            src={BeautyClinicImage}
            style={{
              height: '100%',
              objectFit: 'contain'
            }}
          />
        </Grid>
        <Grid item mt={4} sx={{ textAlign: 'center' }}>
          <Button
            sx={{ borderRadius: (theme) => theme.spacing(1.5), py: 1.7 }}
            variant='contained'
            size='small'
            onClick={() => props.onClose()}>
            Use this template
          </Button>
        </Grid>
      </Grid>
    </>
  );
};
