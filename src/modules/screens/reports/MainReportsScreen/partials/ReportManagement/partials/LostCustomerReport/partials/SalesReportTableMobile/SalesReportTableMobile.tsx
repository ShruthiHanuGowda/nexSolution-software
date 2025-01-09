import { Box } from '@flyksoft/design';

import { TableRowMobile } from './partials/TableRowMobile/TableRowMobile';

export const SalesReportTableMobile = () => {
  return (
    <Box
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        border: (theme) => `2px solid ${theme.palette.grey[200]}`,
        backgroundColor: (theme) => theme.palette.background.paper,
        width: '100%',
      }}
      p={1}
    >
      <TableRowMobile />
      <TableRowMobile />
    </Box>
  );
};
