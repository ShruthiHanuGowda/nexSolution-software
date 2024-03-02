import { AddSvg } from '@flyksoft/icons/svg/common/AddSvg';
import { Box } from '@flyksoft/design/components/importer';
import { useNavigate } from 'react-router-dom';

export const AddBottomButton = (props: any) => {
  const navigate = useNavigate();

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'end',
        backgroundColor: (theme: any) => theme.palette.primary.main,
        borderRadius: (theme: any) => theme.spacing(1),
        cursor: 'pointer',
      }}
      p={1}
      onClick={() => props.onclick()}
    >
      <AddSvg />
    </Box>
  );
};
