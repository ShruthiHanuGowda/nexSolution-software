import {
  Body1,
  Box,
  ButtonBase,
  FormControl,
  FormControlLabel,
  MenuItem,
  Select,
  Switch,
} from '@flyksoft/design';

export const NailsServices = () => {
  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Body1 sx={{ fontWeight: 600 }}>Nails</Body1>
        <ButtonBase>
          <Body1
            sx={{
              color: (theme) => theme.palette.primary.main,
              fontWeight: 600,
            }}
          >
            Enable All
          </Body1>
        </ButtonBase>
      </Box>
      <Box
        sx={{
          backgroundColor: (theme) => theme.palette.background.paper,
          borderRadius: (theme) => theme.spacing(3),
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          boxShadow: (theme) => theme.shadows[17],
          mt: 2.5,
          mb: 2,
          px: 4,
          pt: 2,
          pb: 3,
        }}
      >
        <FormControlLabel
          sx={{
            alignItems: 'center',
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={<Switch sx={{ mr: 3 }} size='medium' />}
          label='Manicure'
        />
        <Box sx={{ display: 'grid', gap: 4, mt: 4, pl: 9.5 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Body1>Duration</Body1>
            <FormControl
              variant='standard'
              sx={{
                m: 1,
                minWidth: 120,
                '& .MuiInputBase-root': {
                  border: '2px solid transparent',
                  '&:hover': {
                    border: '2px solid transparent',
                  },
                },
              }}
            >
              <Select
                labelId='demo-simple-select-standard-label'
                id='demo-simple-select-standard'
                sx={{ border: 'none', outline: 'none' }}
              >
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Body1>Price</Body1>
            <FormControl
              variant='standard'
              sx={{
                m: 1,
                minWidth: 120,
                '& .MuiInputBase-root': {
                  border: '2px solid transparent',
                  '&:hover': {
                    border: '2px solid transparent',
                  },
                },
              }}
            >
              <Select
                labelId='demo-simple-select-standard-label'
                id='demo-simple-select-standard'
                sx={{ border: 'none', outline: 'none' }}
              >
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Body1>Additional Option</Body1>
        </Box>
      </Box>

      <Box
        sx={{
          backgroundColor: (theme) => theme.palette.background.paper,
          borderRadius: (theme) => theme.spacing(3),
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          boxShadow: (theme) => theme.shadows[17],
          mt: 2.5,
          mb: 2,
          px: 4,
          pt: 2,
          pb: 3,
        }}
      >
        <FormControlLabel
          sx={{
            alignItems: 'center',
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={<Switch sx={{ mr: 3 }} size='medium' />}
          label='Pedicure'
        />
        <Box sx={{ display: 'grid', gap: 4, mt: 4, pl: 9.5 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Body1>Duration</Body1>
            <FormControl
              variant='standard'
              sx={{
                m: 1,
                minWidth: 120,
                '& .MuiInputBase-root': {
                  border: '2px solid transparent',
                  '&:hover': {
                    border: '2px solid transparent',
                  },
                },
              }}
            >
              <Select
                labelId='demo-simple-select-standard-label'
                id='demo-simple-select-standard'
                sx={{ border: 'none', outline: 'none' }}
              >
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Body1>Price</Body1>
            <FormControl
              variant='standard'
              sx={{
                m: 1,
                minWidth: 120,
                '& .MuiInputBase-root': {
                  border: '2px solid transparent',
                  '&:hover': {
                    border: '2px solid transparent',
                  },
                },
              }}
            >
              <Select
                labelId='demo-simple-select-standard-label'
                id='demo-simple-select-standard'
                sx={{ border: 'none', outline: 'none' }}
              >
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Body1>Additional Option</Body1>
        </Box>
      </Box>

      <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
        <ButtonBase>
          <Body1
            sx={{
              color: (theme) => theme.palette.primary.main,
              fontWeight: 600,
            }}
          >
            Enable All
          </Body1>
        </ButtonBase>
      </Box>

      <Box
        sx={{
          backgroundColor: (theme) => theme.palette.background.paper,
          borderRadius: (theme) => theme.spacing(3),
          border: (theme) => `1px solid ${theme.palette.grey[300]}`,
          boxShadow: (theme) => theme.shadows[17],
          mt: 2.5,
          mb: 2,
          px: 4,
          pt: 2,
          pb: 3,
        }}
      >
        <FormControlLabel
          sx={{
            alignItems: 'center',
            '& .MuiTypography-root': {
              fontSize: '16px',
              fontWeight: 500,
            },
          }}
          control={<Switch sx={{ mr: 3 }} size='medium' />}
          label='Facial Treatment'
        />
        <Box sx={{ display: 'grid', gap: 4, mt: 4, pl: 9.5 }}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Body1>Duration</Body1>
            <FormControl
              variant='standard'
              sx={{
                m: 1,
                minWidth: 120,
                '& .MuiInputBase-root': {
                  border: '2px solid transparent',
                  '&:hover': {
                    border: '2px solid transparent',
                  },
                },
              }}
            >
              <Select
                labelId='demo-simple-select-standard-label'
                id='demo-simple-select-standard'
                sx={{ border: 'none', outline: 'none' }}
              >
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <Body1>Price</Body1>
            <FormControl
              variant='standard'
              sx={{
                m: 1,
                minWidth: 120,
                '& .MuiInputBase-root': {
                  border: '2px solid transparent',
                  '&:hover': {
                    border: '2px solid transparent',
                  },
                },
              }}
            >
              <Select
                labelId='demo-simple-select-standard-label'
                id='demo-simple-select-standard'
                sx={{ border: 'none', outline: 'none' }}
              >
                <MenuItem value={10}>Ten</MenuItem>
                <MenuItem value={20}>Twenty</MenuItem>
                <MenuItem value={30}>Thirty</MenuItem>
              </Select>
            </FormControl>
          </Box>
          <Body1>Additional Option</Body1>
        </Box>
      </Box>
    </>
  );
};
