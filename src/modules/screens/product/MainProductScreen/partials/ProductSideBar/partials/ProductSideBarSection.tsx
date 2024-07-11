import React, { ReactNode, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import Collapse from '@mui/material/Collapse';

import { Button } from '@flyksoft/design';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Box, Grid } from '@flyksoft/design/components/importer';
import { AddSvg } from '@flyksoft/icons/svg';
import { AddSquare } from '@flyksoft/icons/svg/common/AddSquare';
import { ROUTES } from '@flyksoft/routes/router';

import { ProductSideBarSectionSub } from './ProductSideBarSectionSub';
import { useAtom } from 'jotai';
import { initialPurchaseOrder, purchaseOrderAtom } from '../../ProductManagement/NewPurchaseOrder';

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
export const ProductSideBarSection: React.FC<ISideSections> = ({ sbEl }) => {
  const { name, link, Icon, buttonText, subSection = [] } = sbEl;
  const [purchaseOrder, setPurchaseOrder] = useAtom(purchaseOrderAtom);
  const navigate = useNavigate();
  const [open, setOpen] = useState<boolean>(true);
  const { t } = useTranslation();
  const MenuItemChildren = true ? (
    <Collapse in={open} timeout='auto' unmountOnExit>
      <Grid container alignItems='center' justifyContent='center'>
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
          fullWidth
          startIcon={<AddSvg />}
          onClick={() => navigate(link)}
        >
          {buttonText}
        </Button>
      </Grid>
      <Box display='flex' flexDirection='row' mb={2}>
        <AddSquare
          style={{ cursor: 'pointer', width: 20, height: 20 }}
          onClick={() => navigate(ROUTES.PRODUCT_NEW_PURCHASE.main.href)}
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
          onClick={() => {setPurchaseOrder(initialPurchaseOrder);navigate(ROUTES.PRODUCT_NEW_PURCHASE.main.href)}}
        >
          {t('Add purchase order')}
        </Body2>
      </Box>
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
