import { useEffect, useState } from 'react';
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogContentText,
  Grid,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useUpdateCategoryMutation } from 'apis/Category/categoryApi';

import { Body2, InputText } from '@flyksoft/design/components';
import { BRANCH_ID } from '@flyksoft/helpers/constants';

export interface Cat {
  id: string;
  name: string;
}
interface EditCatModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit?: () => void;
  cat: Cat;
}

const EditCatModal = ({ open, onClose, cat }: EditCatModalProps) => {
  const [value, setValue] = useState(cat?.name);
  const theme = useTheme();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const updateCategoryMutation = useUpdateCategoryMutation(BRANCH_ID);

  useEffect(() => {
    if (cat?.name) {
      setValue(cat?.name);
    }
  }, [cat?.name]);
  const onSubmit = () => {
    updateCategoryMutation.mutate({
      id: cat?.id,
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
          alignItems: 'center',
        },
        '& .MuiDialogContent-root': {
          width: '342px',
        },
      }}
    >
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
          </Grid>
        </DialogContentText>
      </DialogContent>
      <DialogActions>
        <Button
          autoFocus
          onClick={() => {
            onClose();
            setValue(null);
          }}
          variant='outlined'
          color='secondary'
        >
          Cancel
        </Button>
        <Button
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
