import {
  Box,
  ButtonBase,
  Dialog,
  DialogContent,
  DialogTitle,
  Divider,
  useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { useFetchCategoriesQuery } from 'apis/Category/categoryApi';
import { atom, useSetAtom } from 'jotai';

import { Body2 } from '@flyksoft/design/components';
import { AddSquare, CloseSvg, DeleteSvg, EditSvg } from '@flyksoft/icons/svg';

import {
  addCategoryModalAtom,
  deleteCategoryModalAtom,
  editCategoryModalAtom,
} from '..';

interface ManageCategoryModalProps {
  open: boolean;
  onClose: () => void;
  type: 'employee' | 'service' | 'product'|'customer';
}
export const selectedCategoryAtom = atom<{
  id: string;
  name: string;
} | undefined>(undefined);

const ManageCategoryModal = ({
  open,
  onClose,
  type = 'product',
}: ManageCategoryModalProps) => {
  const theme = useTheme();

  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const setEditCategoryModal = useSetAtom(editCategoryModalAtom);
  const setAddCategoryModal = useSetAtom(addCategoryModalAtom);
  const setSelectedCategory = useSetAtom(selectedCategoryAtom);
  const setDeleteCategoryModal = useSetAtom(deleteCategoryModalAtom);

  const { data: categories } = useFetchCategoriesQuery(type);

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
        Manage Category
      </DialogTitle>
      <DialogContent>
        <Box
          display='flex'
          sx={{ mt: 1, alignItems: 'center' }}
          flexDirection='row'
        >
          <AddSquare
            style={{ cursor: 'pointer', width: '13px', height: '13px' }}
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
            onClick={() => {
              setAddCategoryModal(true);
              onClose();
            }}
          >
            Add Category
          </Body2>
        </Box>
        <Divider sx={{ height: 4, mt: 2, mb: 2 }} />
        {categories?.data?.results?.map((item) => (
          <Box key={item.id}
          sx={{ mt: 3, mb: 3, fontWeight: '500' }}>
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                width: '100%',
              }}
            >
              {item.name}
              <Box>
                <ButtonBase
                  onClick={(e) => {
                    setSelectedCategory(item);
                    setEditCategoryModal(true);
                    onClose();
                  }}
                  sx={{ pr: 2 }}
                >
                  <EditSvg />
                </ButtonBase>{' '}
                <ButtonBase
                  onClick={(e) => {
                    setSelectedCategory(item);
                    setDeleteCategoryModal(true);
                  }}
                >
                  <DeleteSvg />
                </ButtonBase>
              </Box>
            </Box>
            <Divider sx={{ height: 4, mt: 2, mb: 2 }} />
          </Box>
        ))}
      </DialogContent>
    </Dialog>
  );
};

export default ManageCategoryModal;
