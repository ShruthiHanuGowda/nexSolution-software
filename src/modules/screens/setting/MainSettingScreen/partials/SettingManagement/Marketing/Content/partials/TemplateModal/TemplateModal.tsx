import { Box, Grid, ButtonBase } from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import BeautyClinicImage from '../../../../../../../../../../../public/BeautyClinic.jpg';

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
      >
        <Grid
        >
          <ButtonBase sx={{
            position: 'absolute',
            top: '.1rem',
            right: '1rem'
          }}
            onClick={() => props.onClose()}
          >
            <CloseSvg />
          </ButtonBase>
        </Grid>
        <Grid>
          <img
            src={BeautyClinicImage}
            style={{
              height: '30rem',
              width: '35rem',
            }}
          />
        </Grid>
      </Grid>
    </>
  );
};
