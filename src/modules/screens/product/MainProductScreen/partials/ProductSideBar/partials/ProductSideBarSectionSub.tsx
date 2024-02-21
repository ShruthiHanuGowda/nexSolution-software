import { useState } from 'react';
import { ProductSideBarSectionMenuItem } from './ProductSideBarSectionMenuItem';
import {
  ListItemText,
  ListItemIcon,
} from '@flyksoft/design/components/importer';
import { ArrowUp, ArrowDown } from '@flyksoft/icons';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import Collapse from '@material-ui/core/Collapse';
import { Link } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';

export const ProductSideBarSectionSub = ({ subSEC }) => {
  const [childOpen, setChildOpen] = useState<boolean>(false);
  function handleChildClick() {
    setChildOpen(!childOpen);
  }
  const navigate = useNavigate();

  const MenuItemChildChildren = subSEC?.subs?.length ? (
    <Collapse in={childOpen} timeout='auto' unmountOnExit>
      {subSEC.subs.map((sub) => (
        <Link to={`categories/${sub.name}/details`}>
          <Typography fontSize={14} sx={{ ml: 9, mt: 1, color: 'black' }}>
            {sub.name}
          </Typography>
        </Link>
      ))}
    </Collapse>
  ) : null;
  return (
    <>
      <ProductSideBarSectionMenuItem onClick={handleChildClick}>
        {!!subSEC.Icon && <ListItemIcon>{subSEC.Icon}</ListItemIcon>}
        <ListItemText
          sx={{
            alignItems: 'center',
            '& .MuiTypography-root': {
              fontSize: '13px',
              fontWeight: 900,
            },
          }}
          onClick={() => navigate(subSEC.link)}
          primary={subSEC.name}
          inset={!subSEC.Icon}
        />
        {subSEC?.subs?.length && !childOpen && <ArrowDown />}
        {subSEC?.subs?.length && childOpen && <ArrowUp />}
      </ProductSideBarSectionMenuItem>
      {MenuItemChildChildren}
    </>
  );
};
