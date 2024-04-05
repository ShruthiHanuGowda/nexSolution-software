import { useEffect, useState } from 'react';
import {
  Button,
  ButtonBase,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  DialogTitle,
  Grid,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useUpdateBrand } from 'apis/Brand/BrandApi';
import { useAtomValue, useSetAtom } from 'jotai';

import { Body2, InputText } from '@flyksoft/design/components';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { CloseSvg } from '@flyksoft/icons/svg';

import { manageBrandModalAtom } from '..';

import { selectedBrandAtom } from './ManageBrandModal';

export interface Brand {
  id: string;
  name: string;
}
interface EditBrandModalProps {
  open: boolean;
  onClose: () => void;
}

const EditBrandModal = ({ open, onClose }: EditBrandModalProps) => {
  const selectedBrand = useAtomValue(selectedBrandAtom);
  const [value, setValue] = useState(selectedBrand?.name);
  const setManageBrandModal = useSetAtom(manageBrandModalAtom);

  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const updateBrand = useUpdateBrand(BRANCH_ID);

  useEffect(() => {
    if (selectedBrand?.name) {
      setValue(selectedBrand?.name);
    }
  }, [selectedBrand]);
  const onSubmit = () => {
    updateBrand.mutate({
      id: selectedBrand?.id,
      name: value,
    });
    setValue(null);
    onClose();
  };

  return (
    <Dialog
      fullScreen={fullScreen}
      open={open}
      onClose={onClose}
      aria-labelledby='responsive-dialog-title'
      sx={{
        '& .MuiTypography-h6': {
          fontSize: '28px',
          fontWeight: 'bold',
        },
        '& .MuiPaper-root': {
          width: '600px',
          padding: '0 50px 50px 50px',
        },
      }}
    >
      <ButtonBase
        sx={{ position: 'absolute', top: '20px', right: '40px' }}
        onClick={() => {
          onClose();
        }}
      >
        <CloseSvg />
      </ButtonBase>
      <DialogTitle
        id='responsive-dialog-title'
        sx={{
          pt: 7,
          fontWeight: '600 !important',
          fontSize: '20px !important',
          justifyContent: 'center',
          display: 'flex',
        }}
      >
        Edit Brands
      </DialogTitle>
      <DialogContent>
        <DialogContentText
          sx={{
            color: (theme) => theme.palette.text.secondary,
            fontWeight: 600,
          }}
        >
          <Grid item mb={2}>
            <Body2
              sx={{
                color: (theme: any) => theme.palette.text.primary,
                fontWeight: 600,
              }}
              mb={1}
            >
              brand name
            </Body2>

            <InputText
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
              }}
              size='small'
              placeholder='Enter brand name'
            />
          </Grid>
        </DialogContentText>
      </DialogContent>

      <DialogActions
        sx={{
          justifyContent: 'center',
          display: 'flex',
        }}
      >
        <Button
          sx={{ width: '155px' }}
          autoFocus
          onClick={() => {
            onClose();
            setValue(null);
            setManageBrandModal(true);
          }}
          variant='outlined'
          color='secondary'
        >
          Cancel
        </Button>
        <Button
          sx={{ width: '155px' }}
          onClick={onSubmit}
          autoFocus
          variant='contained'
          color='primary'
        >
          Create
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditBrandModal;
