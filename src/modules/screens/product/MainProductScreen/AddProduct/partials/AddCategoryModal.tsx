import { useState } from 'react';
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
import { useCreateCategoryMutation } from 'apis/Category/categoryApi';
import { useSetAtom } from 'jotai';

import { Body2, InputText } from '@flyksoft/design/components';
import { CloseSvg } from '@flyksoft/icons/svg';

import { manageCategoryModalAtom } from '..';

interface AddCategoryModalProps {
  open: boolean;
  onClose: () => void;
  type: 'service' | 'product' | 'employee';
}

const AddCategoryModal = ({ open, onClose, type }: AddCategoryModalProps) => {
  const theme = useTheme();

  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const [value, setValue] = useState('');
  const setManageCategoryModal = useSetAtom(manageCategoryModalAtom);

  const createCategoryMutation = useCreateCategoryMutation();
  const error = createCategoryMutation.error;
  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await createCategoryMutation.mutateAsync({
        name: value,
        type: type,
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
            placeholder='Enter category name'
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

export default AddCategoryModal;

const ErrorTitle = styled('p')({
  color: 'red',
  marginTop: '6px',
});
