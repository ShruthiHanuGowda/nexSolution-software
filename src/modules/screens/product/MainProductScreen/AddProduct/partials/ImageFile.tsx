import { FunctionComponent } from 'react';
import { TFile } from 'types/common';

import { Grid } from '@flyksoft/design/components/importer';
import { TrashSvg } from '@flyksoft/icons/svg/common/TrashSvg';

interface Props {
  item: TFile;
  handleDelete: (item: TFile) => void;
}

export const ImageFile: FunctionComponent<Props> = ({ item, handleDelete }) => {
  return (
    <Grid
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        border: (theme) => `2px solid ${theme.palette.grey[200]}`,
        p: 1,
        pr: 2,
        pl: 2,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexDirection: 'row',
        minWidth: '250px',
      }}
      item
      lg={4}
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
        srcSet={`${item}?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
        src={`${item.url}`}
        alt={'item.title'}
        loading='lazy'
      />
      <TrashSvg onClick={() => handleDelete(item)} />
    </Grid>
  );
};
