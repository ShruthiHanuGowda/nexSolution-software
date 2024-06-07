import Collapse from '@mui/material/Collapse';
import React, { ReactNode, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { Body2, Box } from '@flyksoft/design';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import {
  ListItemIcon
} from '@flyksoft/design/components/importer';
import { AddProduct, ArrowDown, ArrowUp } from '@flyksoft/icons';
import { ROUTES } from '@flyksoft/routes/router';
interface MenuItemsType {
  id: number;
  name: string;
  href: string;
}

interface SideBarSectionSubPropsType {
  resource: {
    id: number;
    name: string;
    href: string;
    icon: ReactNode;
    subs: MenuItemsType[];
  };
}

export const SideBarSectionSub: React.FC<SideBarSectionSubPropsType> = ({ resource }) => {
  const [open, setOpen] = useState<boolean>(false);
  const navigate = useNavigate();

  function handleClick() {
    navigate((`${ROUTES.SETTING_RESOURCES_SCREEN_GROUP.main.href}/${resource.id}/details`));
  }
  function handleClickOpen() {
    setOpen(!open);

  }
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          cursor: 'pointer',
          p: 1,
        }}
      >
        <ListItemIcon>
          <AddProduct />
        </ListItemIcon>
        <Body2
        fontSize={14}
        fontWeight={600}
          sx={{
            minWidth:100,
            alignItems: 'center',
            '& .MuiTypography-root': {
              width: 'fit-content',
            },
          }}
          onClick={handleClick}
        >{resource.name}</Body2>
        <Box sx={{width: '100%',display: 'flex' ,justifyContent: 'flex-end'}} onClick={handleClickOpen}>
        {resource?.resources?.length > 0 ? (
          open ? (
            <ArrowUp />
          ) : (
            <ArrowDown />
          )
        ) : null}
        </Box>
      </Box>
      <Collapse in={open} timeout='auto' unmountOnExit>
        {resource?.resources?.map((sub: MenuItemsType) => (
          <Link to={`${ROUTES.SETTING_RESOURCES_SCREEN.main.href}/${sub.id}/details`} key={sub.id}>
            <Typography fontSize={14} sx={{ ml: 9, mt: 1, color: 'black' }}>
              {sub.name}
            </Typography>
          </Link>
        ))}
      </Collapse>
    </>
  );
};
