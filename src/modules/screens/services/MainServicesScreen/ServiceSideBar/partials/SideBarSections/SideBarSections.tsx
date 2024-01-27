import React, { useState, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ListItemIcon,
  ListItemText,
  Grid,
} from '@flyksoft/design/components/importer';
import Collapse from '@material-ui/core/Collapse';
import { Button } from '@flyksoft/design';
import { AddSvg } from '@flyksoft/icons/svg';
import { OutlineAddSvg, ArrowUp, ArrowDown } from '@flyksoft/icons';
import { Typography } from '@flyksoft/design/components/dataDisplay/Typography/Typography';
import SideBarMenuItem from './SideBarMenuItem';
import { SideBarSectionSub } from '../SideBarSectionSub';

interface SubSection {
  name: string;
  Icon: React.ReactNode;
  subs?: SubSection[];
}

interface ISideSections {
  sbEl: {
    name: string;
    link: string;
    Icon: ReactNode;
    buttonText: string;
    subSection?: SubSection[];
  };
}
export const SideBarSections: React.FC<ISideSections> = ({ sbEl }) => {
  const { name, link, Icon, buttonText, subSection = [] } = sbEl;

  const navigate = useNavigate();

  const isExpandable = true;
  const [open, setOpen] = useState<boolean>(true);
  const [childOpen, setChildOpen] = useState<boolean>(false);
  function handleClick() {
    setOpen(true);
  }
  function handleChildClick() {
    setChildOpen(!childOpen);
  }
  const MenuItemRoot = (
    <></>
    // <SideBarMenuItem onClick={handleClick}>
    //   <ListItemText
    //     sx={{
    //       alignItems: 'center',
    //       '& .MuiTypography-root': {
    //         fontSize: '20px',
    //         fontWeight: 500,
    //       },
    //     }}
    //     primary={name}
    //     inset={!Icon}
    //   />
    //   {isExpandable && !open && <ArrowDown />}
    //   {isExpandable && open && <ArrowUp />}
    // </SideBarMenuItem>
  );

  const MenuItemChildren = true ? (
    <Collapse in={open} timeout='auto' unmountOnExit>
      <Grid container alignItems="center" justifyContent="center">
        <Button
          sx={{
            borderRadius: (theme) => theme.spacing(1.5),
            p: 1,
            py: 1.2,
            mt: 0,
            mb: 3,
            fontSize: '18px !important',
          }}
          variant='contained'
          size='small'
          startIcon={<AddSvg />}
          onClick={() => navigate(link)}
        >
          {buttonText}
        </Button>
      </Grid>
      {subSection.map((subSEC) => (
        <SideBarSectionSub subSEC={subSEC} open={open}></SideBarSectionSub>
      ))}
    </Collapse>
  ) : null;

  return (
    <Grid item>
      {MenuItemRoot}
      {MenuItemChildren}
    </Grid>
  );
};
