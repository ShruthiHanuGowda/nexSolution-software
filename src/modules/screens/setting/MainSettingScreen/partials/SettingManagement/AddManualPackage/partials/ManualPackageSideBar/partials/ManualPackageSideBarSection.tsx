import React, { useState, ReactNode } from 'react';
import { useNavigate } from 'react-router-dom';
import { Grid } from '@flyksoft/design/components/importer';
import Collapse from '@material-ui/core/Collapse';
import { Button } from '@flyksoft/design';
import { AddSvg } from '@flyksoft/icons/svg';
import { ProductSideBarSectionSub } from '../../../../../../../../product/MainProductScreen/partials/ProductSideBar/partials/ProductSideBarSectionSub';
import { ROUTES } from '@flyksoft/routes/router';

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
export const ManualPackageSideBarSection: React.FC<ISideSections> = ({
  sbEl,
}) => {
  const { name, link, Icon, buttonText, subSection = [] } = sbEl;
  const navigate = useNavigate();
  const [open, setOpen] = useState<boolean>(true);
  const MenuItemChildren = true ? (
    <Collapse in={open} timeout='auto' unmountOnExit>
      <Grid container alignItems='center' justifyContent='center'>
        <Button
          sx={{
            borderRadius: (theme) => theme.spacing(1.5),
            p: 0.5,
            py: 1.2,
            mt: 0,
            mb: 3,
            fontSize: '14px !important',
          }}
          variant='contained'
          size='small'
          fullWidth
          startIcon={<AddSvg />}
          onClick={() => navigate(link)}
        >
          {buttonText}
        </Button>
        <Button
          sx={{
            borderRadius: (theme) => theme.spacing(1.5),
            p: 0.5,
            py: 1.2,
            mt: 0,
            mb: 3,
            fontSize: '14px !important',
          }}
          variant='outlined'
          size='small'
          fullWidth
          onClick={() => navigate(ROUTES.SETTING_ADD_MANUAL_PACKAGE.main.href)}
        >
          Manual Package
        </Button>
      </Grid>
      {subSection.map((subSEC, index) => (
        <ProductSideBarSectionSub
          key={index}
          subSEC={subSEC}
          open={open}
        ></ProductSideBarSectionSub>
      ))}
    </Collapse>
  ) : null;

  return <Grid item>{MenuItemChildren}</Grid>;
};
