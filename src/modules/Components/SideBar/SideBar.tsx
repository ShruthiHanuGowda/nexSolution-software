import { Grid } from '@flyksoft/design/components/importer';

export const SideBar = ({ children, lean = false, noBorder = false }) => {
  return (
    <Grid
      container
      sx={{
        background: (theme) => theme.palette.background.paper,
        border: noBorder
          ? '0'
          : (theme) => `2px solid ${theme.palette.grey[300]}`,
        height: '100%',
        width: '100%',
        borderTop: 'none',
        flexDirection: 'column',
        overflowX: 'hidden',
        // paddingRight: "0px !important",
        // paddingLeft: "20px"
      }}
      mt={0}
      p={lean ? 0 : 1}
    // direction='column'
    >
      {children}
    </Grid>
  );
};
