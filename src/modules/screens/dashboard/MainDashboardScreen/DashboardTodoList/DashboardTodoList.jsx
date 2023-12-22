import { Box, Subtitle2 } from '@flyksoft/design';

export const DashboardTodoList = () => {
  return (
    <Box
      sx={{
        borderRadius: (theme) => theme.spacing(2.5),
        boxShadow: (theme) => theme.shadows[11],
        backgroundColor: (theme) => theme.palette.grey[100],
        border: (theme) => `1px solid ${theme.palette.grey[300]}`,
        p: 4,
        pb: 5,
        flex: 1,
      }}
    >
      <Box>
        <Subtitle2 sx={{ color: (theme) => theme.palette.primary.main }}>
          To-Do-List
        </Subtitle2>
      </Box>
    </Box>
  );
};
