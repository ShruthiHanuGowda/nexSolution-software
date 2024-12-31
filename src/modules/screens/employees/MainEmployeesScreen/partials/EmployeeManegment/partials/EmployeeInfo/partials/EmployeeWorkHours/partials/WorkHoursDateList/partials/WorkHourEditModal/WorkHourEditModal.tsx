import { Body1, Box, ButtonBase, Subtitle1 } from '@flyksoft/design';
import { CloseSvg } from '@flyksoft/icons/svg'; // Assuming CloseSvg is available for the close button
import { format } from 'date-fns';
import { Dispatch, SetStateAction } from 'react';

export const WorkHourEditModal = (props: {
  onRepeating: Dispatch<SetStateAction<any>>;
  onClose: () => void;  // Added onClose prop for modal close functionality
}) => {
  const today = new Date();
  const formattedDate = format(today, 'MMM dd, yyyy');  // Format today's date
  // const [isModalOpen, setIsModalOpen] = useState(false);
  return (
    <>
      <Box
        sx={{
          position: 'absolute' as const,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: { lg: 600, xs: 260 },   // Adjusted width for smaller screen
          height: { lg: 450, xs: 250 },  // Adjusted height for smaller screen
          backgroundColor: '#101010CC',
          bgcolor: 'background.paper',
          borderRadius: (theme) => theme.spacing(2),  // Reduced border-radius for a more compact look
          boxShadow: 24,
          p: { lg: 5, xs: 2 },  // Adjusted padding to fit new size
          pb: { lg: 7, xs: 3 },  // Adjusted bottom padding
        }}
      >
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            gap: { lg: 4, xs: 2 },
            position: 'relative',  // Added to position the close button correctly
          }}
        >
          {/* Close button */}
          <ButtonBase
            sx={{
              position: 'absolute',
              top: '0rem',
              right: '0rem',
            }}
            onClick={() => props.onClose()}  // Close modal when clicked
          >
            <CloseSvg />
          </ButtonBase>

          <Subtitle1
            sx={{ pb: { lg: 0.5, xs: 1 }, fontSize: { lg: 18, xs: 14 } }}  // Adjusted subtitle size
          >
            What would you like to edit?
          </Subtitle1>

          <ButtonBase onClick={() => props.onRepeating(false)}>
            <Box
              sx={{
                border: (theme) => `2px solid ${theme.palette.text.secondary}`,
                borderRadius: (theme) => theme.spacing(1.5),
                display: 'grid',
                alignContent: 'center',
                // gap: { lg: 3, xs: 1 },
                // p: { lg: 3, xs: 1 },
                width: { lg: 400, xs: 200 },  // Adjusted button width for smaller screens
                height: { lg: 110, xs: 70 },
                textAlign: 'center',  // Ensures text is centered
              }}
            >
              <Subtitle1 fontWeight={600} fontSize={{ lg: 18, xs: 14 }}>
                Repeating shifts
              </Subtitle1>
              <Body1
                fontSize={{ lg: 16, xs: 12 }}
                sx={{ color: (theme) => theme.palette.text.secondary }}
              >
                All Fridays beginning with {formattedDate}
              </Body1>
            </Box>
          </ButtonBase>

          <ButtonBase onClick={() => props.onRepeating(true)}>
            <Box
              sx={{
                border: (theme) => `2px solid ${theme.palette.text.secondary}`,
                borderRadius: (theme) => theme.spacing(1.5),
                display: 'grid',
                alignContent: 'center',
                // gap: { lg: 3, xs: 1 },
                // p: { lg: 3, xs: 1 },
                width: { lg: 400, xs: 200 },  // Adjusted button width for smaller screens
                height: { lg: 110, xs: 70 },
                textAlign: 'center',  // Ensures text is centered
              }}
            >
              <Subtitle1
                fontWeight={600} fontSize={{ lg: 18, xs: 14 }}
              >
                This day only
              </Subtitle1>
              <Body1
                fontSize={{ lg: 16, xs: 12 }}
                sx={{ color: (theme) => theme.palette.text.secondary }}
              >
                Only {formattedDate}
              </Body1>
            </Box>
          </ButtonBase>
        </Box>
      </Box>
    </>
  );
};
