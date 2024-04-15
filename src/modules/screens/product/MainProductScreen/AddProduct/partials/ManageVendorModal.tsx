import { useNavigate } from 'react-router-dom';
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
import { useGetVendors } from 'apis/Vendor/VendorApi';
import { atom, useSetAtom } from 'jotai';

import { Body2 } from '@flyksoft/design/components';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { AddSquare, CloseSvg, DeleteSvg, EditSvg } from '@flyksoft/icons/svg';
import { ROUTES } from '@flyksoft/routes/router';

import {
  addVendorModalAtom,
  deleteVendorModalAtom,
  editVendorModalAtom,
} from '..';

interface ManageVendorModalProps {
  open: boolean;
  onClose: () => void;
}
export const selectedVendorAtom = atom<{
  id: string;
  name: string;
}>();

const ManageVendorModal = ({ open, onClose }: ManageVendorModalProps) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const fullScreen = useMediaQuery(theme.breakpoints.down('md'));
  const setEditVendorModal = useSetAtom(editVendorModalAtom);
  const setAddVendorModal = useSetAtom(addVendorModalAtom);
  const setSelectedVendor = useSetAtom(selectedVendorAtom);
  const setDeleteVendorModal = useSetAtom(deleteVendorModalAtom);

  const { data: vendors } = useGetVendors(BRANCH_ID);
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
        Manage Vendors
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
              // setAddVendorModal(true);
              navigate(ROUTES.PRODUCT_ADD_ADD_VENDOR.main.href);
              onClose();
            }}
          >
            Add Vendor
          </Body2>
        </Box>
        <Divider sx={{ height: 4, mt: 2, mb: 2 }} />
        {vendors?.results?.map((item) => (
          <Box sx={{ mt: 3, mb: 3, fontWeight: '500' }}>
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
                    `${navigate(`${ROUTES.PRODUCT_Edit_VENDOR.main.href}/${item?.id}`)}`;
                    // setSelectedVendor(item);
                    // setEditVendorModal(true);
                    onClose();
                  }}
                  sx={{ pr: 2 }}
                >
                  <EditSvg />
                </ButtonBase>{' '}
                <ButtonBase
                  onClick={(e) => {
                    setSelectedVendor(item);
                    setDeleteVendorModal(true);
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

export default ManageVendorModal;
