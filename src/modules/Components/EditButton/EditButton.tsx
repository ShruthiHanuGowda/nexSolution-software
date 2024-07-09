import { useTranslation } from 'react-i18next';

import { Button } from '@flyksoft/design/components/inputs/Button/Button';
import { EditSvg } from '@flyksoft/icons/svg';

export const EditButton = (props: { onClick: () => void }) => {
  const { t } = useTranslation();
  return (
    <Button
      sx={{
        borderRadius: (theme) => theme.spacing(1.5),
        backgroundColor: (theme: any) => theme.palette.background.paper,
        border: (theme: any) =>
          `1px solid ${theme.palette.grey[400]} !important`,
        color: 'black !important',
        p: 3,
        py: 2,
        pl: 2,
        pr: 2,
        fontSize: '16px !important',
        maxHeight: '40px',
      }}
      variant='outlined'
      size='small'
      startIcon={<EditSvg width={18} height={18} />}
      onClick={props.onClick}
    >
      {t('Edit')}
    </Button>
  );
};
