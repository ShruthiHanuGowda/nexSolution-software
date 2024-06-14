import { Body2, Box } from '@flyksoft/design';

export const Message = (props: { text: string }) => {
  return (
    <Box
      sx={{
        backgroundColor: '#EAE8F4',
        borderRadius: '15px',
        textAlign: 'start',
        maxWidth: '300px',
        position: 'relative',
        zIndex: 3,
      }}
      p={2}
      px={4}
    >
      <Body2 fontSize={14} fontWeight={400}>
        <div dangerouslySetInnerHTML={{ __html: props.text }} />
      </Body2>
      <Box
        sx={{
          backgroundColor: '#EAE8F4',
          width: '2rem ',
          height: '1.5rem ',
          position: 'absolute',
          rotate: '25deg',
          left: '-.5rem',
          bottom: '1rem',
          zIndex: 2,
        }}
      ></Box>
    </Box>
  );
};
