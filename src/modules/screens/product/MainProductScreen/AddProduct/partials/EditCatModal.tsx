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
import { useUpdateCategoryMutation } from 'apis/Category/categoryApi';
import { useAtomValue, useSetAtom } from 'jotai';

import { Body2, InputText } from '@flyksoft/design/components';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { CloseSvg } from '@flyksoft/icons/svg';

import { manageCategoryModalAtom } from '..';

import { selectedCategoryAtom } from './ManageCategoryModal';

export interface Cat {
  id: string;
  name: string;
}
interface EditCatModalProps {
  open: boolean;
  onClose: () => void;
}

const EditCatModal = ({ open, onClose }: EditCatModalProps) => {
  const selectedCategory = useAtomValue(selectedCategoryAtom);
  const [value, setValue] = useState(selectedCategory?.name);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const setManageCategoryModal = useSetAtom(manageCategoryModalAtom);
  const updateCategoryMutation = useUpdateCategoryMutation(BRANCH_ID);

  useEffect(() => {
    if (selectedCategory?.name) {
      setValue(selectedCategory?.name);
    }
  }, [selectedCategory]);

  const onSubmit = () => {
    updateCategoryMutation.mutate({
      id: selectedCategory?.id,
      name: value!,
      type: 'product',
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
        Edit Category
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
              Category name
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
            setManageCategoryModal(true);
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
          // disabled={amount === null || amount <= 0}
        >
          save
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditCatModal;
