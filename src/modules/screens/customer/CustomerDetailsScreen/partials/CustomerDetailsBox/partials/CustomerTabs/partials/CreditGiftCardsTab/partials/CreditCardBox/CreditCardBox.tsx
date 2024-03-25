import { useState } from 'react';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import { useDeleteCustomerCardMutation } from 'apis/Customer/customerApi';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';

import { Body1, Body2, Box, ButtonBase } from '@flyksoft/design/components';
import { BRANCH_ID } from '@flyksoft/helpers/constants';
import { MoreDotsSvg } from '@flyksoft/icons/svg';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
import { GetPermissionModal } from '@flyksoft/modules/Components/GetPermissionModal/GetPermissionModal';

interface Card {
  cardNumber: string;
  date: string;
  id: string;
  name: string;
  type: string;
}
export const CreditCardBox = ({ card }: Card) => {
  const [deletePermissionModal, setDeletePermissionModal] =
    useState<boolean>(false);

  const deleteCustomerCard = useDeleteCustomerCardMutation(BRANCH_ID);

  const handleDelete = () => {
    deleteCustomerCard.mutate(card.id!);
    setDeletePermissionModal(false);
  };
  const date = new Date(card?.date);
  const expireDate = date.toLocaleString();

  return (
    <Box>
      <Box
        sx={{
          mt: { lg: 3, xs: 2 },
          backgroundColor: (theme) => theme.palette.background.paper,
          py: 2,
          px: { lg: 4, xs: 2 },
          display: 'grid',
          gap: { lg: 3, xs: 2 },
          borderRadius: (theme) => theme.spacing(1.3),
          boxShadow: (theme) => theme.shadows[15],
        }}
      >
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Body1
            sx={{
              color: (theme) => theme.palette.text.primary,
              fontWeight: 600,
              fontSize: { lg: 16, xs: 12 },
            }}
          >
            Visa ending in -
          </Body1>
          <PopupState variant='popover' popupId='demo-popup-menu'>
            {(popupState) => (
              <>
                <ButtonBase
                  {...bindTrigger(popupState)}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 0.5,
                  }}
                >
                  <MoreDotsSvg color='primary' />
                </ButtonBase>
                <Menu
                  slotProps={{
                    paper: {
                      sx: {
                        border: (theme) =>
                          `1px solid ${theme.palette.grey[400]}`,
                        boxShadow: (theme) => theme.shadows[14],
                        borderRadius: (theme) => theme.spacing(1.2),
                      },
                    },
                  }}
                  {...bindMenu(popupState)}
                >
                  <MenuItem
                    sx={{ gap: 1, py: 1 }}
                    onClick={() => setDeletePermissionModal(true)}
                  >
                    <DeleteSvg />
                    <Body2>Delete</Body2>
                  </MenuItem>
                </Menu>
              </>
            )}
          </PopupState>
        </Box>

        <Box sx={{ display: 'flex', gap: { lg: 9, xs: 6.5 } }}>
          <Box sx={{ display: 'grid', gap: { lg: 2, xs: 1 } }}>
            <Body2
              sx={{
                fontSize: { lg: 14, xs: 10 },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              Expires
            </Body2>
            <Body2
              sx={{
                fontSize: { lg: 16, xs: 12 },
                color: (theme) => theme.palette.text.primary,
                fontWeight: 600,
              }}
            >
              {expireDate}
            </Body2>
          </Box>
          <Box sx={{ display: 'grid', gap: { lg: 2, xs: 1 } }}>
            <Body2
              sx={{
                fontSize: { lg: 14, xs: 10 },
                color: (theme) => theme.palette.text.secondary,
              }}
            >
              Cardholder Name
            </Body2>
            <Body2
              sx={{
                fontSize: { lg: 16, xs: 12 },
                color: (theme) => theme.palette.text.primary,
                fontWeight: 600,
              }}
            >
              {card?.name}
            </Body2>
          </Box>
        </Box>
      </Box>
      <GetPermissionModal
        open={deletePermissionModal}
        onPermission={() => handleDelete()}
        onCancelation={() => setDeletePermissionModal(false)}
        onClose={() => setDeletePermissionModal(false)}
        title='Delete Card on File'
        subtitle='Are you sure you want to delete this credit card on file?'
        permButtonText='Confirm'
      />
    </Box>
  );
};
