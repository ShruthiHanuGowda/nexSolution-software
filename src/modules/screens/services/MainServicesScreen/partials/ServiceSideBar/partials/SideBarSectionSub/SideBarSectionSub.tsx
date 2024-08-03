import Collapse from '@mui/material/Collapse';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

import { Box } from '@flyksoft/design';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import {
  ListItemIcon,
  ListItemText,
} from '@flyksoft/design/components/importer';
import { AddProduct, ArrowDown, ArrowUp } from '@flyksoft/icons';

export const SideBarSectionSub = ({ category }) => {
  const [open, setOpen] = useState<boolean>(false);
  const navigate = useNavigate();

  function handleClick() {
    setOpen(!open);
    navigate(`category/${category.id}/details`);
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
          width: '90%'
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
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          primary={category.name}
        />
        {category?.services?.length > 0 ? (
          open ? (
            <ArrowUp />
          ) : (
            <ArrowDown />
          )
        ) : null}
      </Box>
      <Collapse in={open} timeout='auto' unmountOnExit>
        {category?.services?.map((service: { name: string; id: string }) => (
          <Link to={`categories/${service.id}/details`} key={service.id}>
            <Typography fontSize={15} sx={{ ml: 9, mt: 1, color: 'black' }}>
              {service.name}
            </Typography>
          </Link>
        ))}
      </Collapse>
    </>
  );
};
