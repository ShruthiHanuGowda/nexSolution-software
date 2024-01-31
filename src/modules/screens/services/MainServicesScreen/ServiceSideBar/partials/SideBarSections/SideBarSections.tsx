import React, { useState, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Grid,
} from '@flyksoft/design/components/importer';
import Collapse from '@material-ui/core/Collapse';
import { Button } from '@flyksoft/design';
import { AddSvg } from '@flyksoft/icons/svg';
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
  const [open, setOpen] = useState<boolean>(true);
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
      {MenuItemChildren}
    </Grid>
  );
};
