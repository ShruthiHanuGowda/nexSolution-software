import React, { ReactNode, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import Collapse from '@mui/material/Collapse';

import { Box } from '@flyksoft/design';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import {
  ListItemIcon,
  ListItemText,
} from '@flyksoft/design/components/importer';
import { AddProduct, ArrowDown, ArrowUp } from '@flyksoft/icons';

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
    setOpen(!open);
    navigate(resource.href);
  }
  return (
    <>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          cursor: 'pointer',
          p: 1,
        }}
        onClick={handleClick}
      >
        <ListItemIcon>
          <AddProduct />
        </ListItemIcon>
        <ListItemText
          sx={{
            alignItems: 'center',
            '& .MuiTypography-root': {
              fontSize: '13px',
              fontWeight: 900,
            },
          }}
          primary={resource.name}
        />
        {resource?.subs?.length > 0 ? (
          open ? (
            <ArrowUp />
          ) : (
            <ArrowDown />
          )
        ) : null}
      </Box>
      <Collapse in={open} timeout='auto' unmountOnExit>
        {resource?.subs?.map((sub: MenuItemsType) => (
          <Link to={`categories/${sub.id}/details`} key={sub.id}>
            <Typography fontSize={14} sx={{ ml: 9, mt: 1, color: 'black' }}>
              {sub.name}
            </Typography>
          </Link>
        ))}
      </Collapse>
    </>
  );
};
