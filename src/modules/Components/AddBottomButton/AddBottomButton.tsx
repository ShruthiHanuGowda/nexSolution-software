import React from 'react';

import { Box } from '@flyksoft/design/components/importer';
import { AddSvg } from '@flyksoft/icons/svg/common/AddSvg';

interface AddBottomButtonProps {
  onclick: () => void;
}

export const AddBottomButton: React.FC<AddBottomButtonProps> = (props) => {
  return (
    <Box
      sx={{
        position: 'absolute',
        bottom: '18px',
        right: '70px',
        display: 'flex',
        justifyContent: 'end',
        backgroundColor: (theme) => theme.palette.primary.main,
        borderRadius: (theme) => theme.spacing(1),
        cursor: 'pointer',
      }}
      p={1}
      onClick={() => props.onclick()}
    >
      <AddSvg />
    </Box>
  );
};
