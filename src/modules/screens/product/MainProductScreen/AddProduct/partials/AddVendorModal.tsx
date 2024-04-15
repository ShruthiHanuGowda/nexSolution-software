import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Button,
  ButtonBase,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { styled } from '@mui/system';
import { useCreateVendor } from 'apis/Vendor/VendorApi';
import { useSetAtom } from 'jotai';

import { Body2, InputText } from '@flyksoft/design/components';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { CloseSvg } from '@flyksoft/icons/svg';

import { manageVendorModalAtom } from '..';

interface AddVendorModalProps {
  open: boolean;
  onClose: () => void;
}

const AddVendorModal = ({ open, onClose }: AddVendorModalProps) => {
  const theme = useTheme();
  const navigate = useNavigate();

  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const [value, setValue] = useState('');
  const setManageVendorModal = useSetAtom(manageVendorModalAtom);

  const createVendor = useCreateVendor(BRANCH_ID);
  const error = createVendor.error;
  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createVendor.mutateAsync({
        name: value,
        type: 'product',
      });
      onClose();
      setValue(null);
    } catch (error) {}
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
        Add Category
      </DialogTitle>
      <DialogContent>
        <Grid item mb={2}>
          <Body2
            sx={{
              color: (theme: any) => theme.palette.text.primary,
              fontWeight: 600,
            }}
            mb={1}
          >
            category name
          </Body2>

          <InputText
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
            }}
            size='small'
            placeholder='Enter brand name'
          />
          {error && <ErrorTitle>{error?.message}</ErrorTitle>}
        </Grid>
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
            setManageCategoryModal(true);
          }}
          variant='outlined'
          color='secondary'
        >
          Cancel
        </Button>
        <Button
          sx={{ width: '155px' }}
          onClick={handleCreate}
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

export default AddVendorModal;

const ErrorTitle = styled('p')({
  color: 'red',
  marginTop: '6px',
});
