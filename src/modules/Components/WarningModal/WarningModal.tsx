import React from 'react';
import { Body2, Box, ButtonBase } from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg';
import { Button } from '@flyksoft/design/components/inputs/Button/Button';

interface IWarningModal {
  title: string;
  subTitle: string;
  buttonText: string;
  onClickHandler: () => void;
  onClose: () => void;
}

export const WarningModal: React.FC<IWarningModal> = (props) => {
  return (
    <>
      <Box
        sx={{
          position: 'absolute' as const,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: 570,
          backgroundColor: '#101010CC',
          bgcolor: 'background.paper',
          borderRadius: (theme) => theme.spacing(3.5),
          boxShadow: 24,
          p: 4,
          pb: 10,
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: 6,
            position: 'relative',
          }}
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
        </Box>
        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }} mt={2}>
          <Body2 mt={4} fontWeight={600} fontSize={28}>
            {props.title}
          </Body2>
          <Body2 mt={4} fontSize={16} fontWeight={600} sx={{
            color: '#808080'
          }}>
            {props.subTitle}
          </Body2>
          <Button
            sx={{ borderRadius: '10px !important', px: 4, marginTop: '2rem', padding: '.5rem 4rem' }}
            variant='contained'
            onClick={() => props.onClickHandler()}
          >
            {props.buttonText}
          </Button>
        </Box>
      </Box>
    </>
  );
};
