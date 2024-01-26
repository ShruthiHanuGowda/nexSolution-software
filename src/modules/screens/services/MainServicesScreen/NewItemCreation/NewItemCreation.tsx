import { Body2 } from '@flyksoft/design/components/dataDisplay/Typography/varients';

export const NewItemCreation = (props: any) => {
  return (
      <Body2
        sx={{
          color: (theme: any) => theme.palette.text.primary,
          fontWeight: 600,
          fontSize: '20px',
        }}
        mb={2}
      >
        New Category
      </Body2>
  );
};
