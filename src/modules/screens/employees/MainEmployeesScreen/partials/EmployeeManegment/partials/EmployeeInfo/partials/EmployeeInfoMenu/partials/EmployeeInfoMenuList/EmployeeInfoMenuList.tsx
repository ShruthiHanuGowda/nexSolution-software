import { FunctionComponent } from 'react';
import { useTranslation } from 'react-i18next';

import { Body1, ButtonBase, ListItem } from '@flyksoft/design/components';

import { EmployeeInfoMenuListProps } from './EmployeeInfoMenuList.type';

export const EmployeeInfoMenuList: FunctionComponent<
  EmployeeInfoMenuListProps
> = (props) => {
  const { t } = useTranslation();
  return (
    <ListItem onClick={props.onClick}>
      <ButtonBase>
        <Body1
          sx={{
            color: (theme) =>
              props.isActive
                ? theme.palette.text.primary + '!important'
                : 'initial',
            fontWeight: props.isActive ? 600 + '!important' : 'initial',
          }}
        >
          {t(props.title)}
        </Body1>
      </ButtonBase>
    </ListItem>
  );
};
