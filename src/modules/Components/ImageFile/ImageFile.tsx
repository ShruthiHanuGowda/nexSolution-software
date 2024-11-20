import { Grid } from '@flyksoft/design/components/importer';
import { TrashSvg } from '@flyksoft/icons/svg/common/TrashSvg';

export const ImageFile = ({ item, handleDelete }) => {
  console.log("am i here too", item)
  return (
    <Grid
      sx={{
        borderRadius: (theme: any) => theme.spacing(2.5),
        border: (theme: any) => `2px solid ${theme.palette.grey[200]}`,
        p: 1,
        pr: 1,
        pl: 1,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexDirection: 'row',
        minWidth: '200px',
      }}
      item
      lg={2}
      m={1}
      key={item}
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
        src={`${item}`}
        alt={'item.title'}
        loading='lazy'
      />
      <TrashSvg sx={{ cursor: 'pointer' }} onClick={() => handleDelete(item)} />
    </Grid>
  );
};
