import { ButtonBase, Link } from '@mui/material';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import PopupState, { bindMenu, bindTrigger } from 'material-ui-popup-state';
import { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';

import { Subtitle3 } from '@flyksoft/design';
import { MenueMeatBallSvg, MenuKebabIcon } from '@flyksoft/icons/svg';
interface ItemOptionType {
  lable: string;
  onClick: (val: any) => void;
  icon: ReactNode;
}

export interface DropMenueType {
  items: ItemOptionType[];
  info?: any;
  verticalMenueSvg?: boolean;
}

export const DropMenue: React.FC<DropMenueType> = (props) => {
  const { verticalMenueSvg = true } = props;
  const { t } = useTranslation();
  return (
    <Link onClick={(event) => event.stopPropagation()}>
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
              {verticalMenueSvg ? (
                <MenuKebabIcon color='primary' />
              ) : (
                <MenueMeatBallSvg />
              )}
            </ButtonBase>
            <Menu
              slotProps={{
                paper: {
                  sx: {
                    border: (theme) => `1px solid ${theme.palette.grey[400]}`,
                    boxShadow: (theme) => theme.shadows[14],
                    borderRadius: (theme) => theme.spacing(1.2),
                  },
                },
              }}
              {...bindMenu(popupState)}
            >
              {props.items?.map((item) => (
                <MenuItem
                  key={item.lable}
                  sx={{ gap: 1, py: 0.5 }}
                  onClick={() => item.onClick(props.info)}
                >
                  {item.icon}
                  <Subtitle3
                    fontSize={14}
                    fontFamily={'inherit'}
                    fontWeight={500}
                  >
                    {t(item.lable)}
                  </Subtitle3>
                </MenuItem>
              ))}
            </Menu>
          </>
        )}
      </PopupState>
    </Link>
  );
};
