import { FunctionComponent } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '@mui/material';
import { useDeleteToDo } from 'apis/settings/todoApis';
import { TTodo } from 'types/todo';

import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
import { Grid } from '@flyksoft/design/components/importer';
import { DeleteSvg, EditSvg } from '@flyksoft/icons/svg';
import { DropMenue } from '@flyksoft/modules/Components/DropMenue/DropMenue';
import { ROUTES } from '@flyksoft/routes/router';

interface Props {
  item: TTodo;
}

const ToDoItem: FunctionComponent<Props> = ({ item }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const { deleteToDo } = useDeleteToDo();
  const { t } = useTranslation();
  const DropMenueItems = [
    {
      lable: t('Edit'),
      icon: <EditSvg />,
      onClick: () =>
        navigate(`${ROUTES.SETTING_ADD_TODO_LIST.main.href}?id=${item.id}`),
    },
    {
      lable: t('Delete'),
      icon: <DeleteSvg />,
      onClick: () => deleteToDo(item.id),
    },
  ];
  return (
    <Grid
      container
      p={2}

      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        border: (theme) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme) => theme.palette.background.paper,
        width: '550px',
        [theme.breakpoints.down('sm')]: {
          width: 'auto',
        },
      }}
      direction='column'
    >
      <Grid item lg={8}>
        <Grid
          item
          sx={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <Body2>{item.name}</Body2>
          <DropMenue items={DropMenueItems} />
        </Grid>
        <Grid item>
          <Body2 fontWeight={400} fontSize={12}>
            {item.status}
          </Body2>
        </Grid>
        <Grid item>
          <Body2 fontWeight={400} fontSize={12}>
            {item.date}
          </Body2>
        </Grid>
      </Grid>
    </Grid>
  );
};

export default ToDoItem;
