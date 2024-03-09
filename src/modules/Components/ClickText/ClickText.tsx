import { Box } from '@flyksoft/design/components/importer';
import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';
export const ClickText = (props: any) => {
  console.log('propsclickIcon: ' , props.ClickIcon)
  return (
    <Box display='flex' sx={{ mt: 1 }} flexDirection='row'>
      {props.ClickIcon}
      <Body2
        alignItems='center'
        justifyContent='center'
        display='flex'
        sx={{
          ml: 1,
          color: (theme: any) => theme.palette.primary.main,
          cursor: 'pointer',
        }}
        onClick={() => props.onClick()}
      >
        {props.text}
      </Body2>
    </Box>
  );
};
