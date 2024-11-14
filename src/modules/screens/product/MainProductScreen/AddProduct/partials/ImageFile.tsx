import { Stack, styled } from '@mui/material';
import Box from '@mui/material/Box';
import { FunctionComponent } from 'react';
import { TFile } from 'types/common';

import { TrashSvg } from '@flyksoft/icons/svg/common/TrashSvg';

type PropsWithDelete = {
  item: TFile;
  handleDelete: (item: TFile) => void;
  disableDelete?: false;
};

type PropsWithoutDelete = {
  item: TFile;
  disableDelete: true;
};

type Props = PropsWithDelete | PropsWithoutDelete;

export const ImageFile: FunctionComponent<Props> = (props) => {
  console.log("props.item.url", props.item)
  const imageUrl = typeof props.item === 'string' ? props.item : props.item?.url;

  return (
    <Stack
      alignItems='center'
      gap='8px'
      direction='row'
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        border: (theme) => `2px solid ${theme.palette.grey[200]}`,
        px: 1,
        py: 2,
      }}
      m={1}
    >
      <img
        style={{
          border: '2px solid #e8ebeb',
          borderRadius: '10px',
          width: '150px',
          height: '100px',
          objectFit: 'cover',
        }}
        srcSet={`${props.item}?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
        src={imageUrl}
        alt={'item.title'}
        loading='lazy'
      />
      {!props.disableDelete && (
        <Box>
          <TrashSvg1 onClick={() => props.handleDelete(props.item)} />
        </Box>
      )}
    </Stack>
  );
};

const TrashSvg1 = styled(TrashSvg)({
  position: 'relative',
});
