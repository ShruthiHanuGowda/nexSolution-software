import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import { FunctionComponent } from 'react';
import { useNavigate } from 'react-router-dom';

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  ButtonBase,
  H6,
  List,
  ListItem,
  Subtitle3,
  Typography,
} from '@flyksoft/design';
import { AngelDown, MoreDotsSvg } from '@flyksoft/icons/svg';
import { DeleteSvg } from '@flyksoft/icons/svg/common/DeleteSvg';
import { EditFillSvg } from '@flyksoft/icons/svg/common/EditFillSvg';
import { ROUTES } from '@flyksoft/routes/router';

import { CustomerOverviewAccordionProps } from './CustomerOverviewAccordion.type';

export const CustomerOverviewAccordion: FunctionComponent<
  CustomerOverviewAccordionProps
> = (props) => {
  const navigate = useNavigate();

  return (
    <Box>
      {props?.title && (
        <H6 sx={{ pl: 5, pb: 1, fontSize: '15px' }}>{props?.title}</H6>
      )}
      <Accordion
        sx={{
          '& .Mui-expanded': {
            backgroundColor: (theme) => theme.palette.grey[100],
          },
        }}
      >
        <AccordionSummary
          expandIcon={<AngelDown />}
          aria-controls='panel1a-content'
          id='panel1a-header'
        >
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              flex: 1,
              pr: 2,
              py: 0.8,
            }}
          >
            <Typography sx={{ fontSize: '14px', fontWeight: 500 }}>
              {props.accordionSummary}
            </Typography>
            <ButtonBase onClick={(event) => event.stopPropagation()}>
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
                        onClick={() => {
                          navigate(
                            `${ROUTES.EDIT_CUSTOMER.main.href}/${props?.id}`
                          );
                        }}
                      >
                        <EditFillSvg />
                        <Subtitle3>Edit</Subtitle3>
                      </MenuItem>
                      <MenuItem
                        sx={{ gap: 1, py: 1 }}
                        onClick={() => {
                          if (props.id && props.accordionSummary) {
                            props?.setSelectDeleteCustomer?.({
                              id: props?.id,
                              name: props?.accordionSummary,
                            });
                          }
                        }}
                      >
                        <DeleteSvg />
                        <Subtitle3>Delete</Subtitle3>
                      </MenuItem>
                    </Menu>
                  </>
                )}
              </PopupState>
            </ButtonBase>
          </Box>
        </AccordionSummary>
        <AccordionDetails
          onClick={() => navigate(ROUTES.CUSTOMER_DETAILS.main.href)}
          sx={{
            backgroundColor: (theme) => theme.palette.grey[100],
            cursor: 'pointer',
          }}
        >
          <List
            sx={{
              pt: 0,
              '& li': {
                pl: 5,
                gap: 2,
                pb: 0,
              },
              '& span': {
                fontWeight: 500,
              },
            }}
          >
            <ListItem>
              <Subtitle3 sx={{ flex: 1 }}>Email</Subtitle3>
              <Subtitle3>{props.email}</Subtitle3>
            </ListItem>
            <ListItem>
              <Subtitle3 sx={{ flex: 1 }}>Phone Number:</Subtitle3>
              <Subtitle3>{props.phoneNumber}</Subtitle3>
            </ListItem>
            <ListItem>
              <Subtitle3 sx={{ flex: 1 }}>Membership</Subtitle3>
              <Subtitle3>{props.membership}</Subtitle3>
            </ListItem>
          </List>
        </AccordionDetails>
      </Accordion>
    </Box>
  );
};
