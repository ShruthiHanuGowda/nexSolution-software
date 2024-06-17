import {
  Body2
} from '@flyksoft/design/components';

interface IPhotoProps {
  src: string;
  handleDelete: (link: string) => void;
}

export const Photo: React.FC<IPhotoProps> = (props) => {
  return (
    <>
      <img
        src={props.src}
        style={{
          width: '100%',
          height: '100%',
          objectFit: "cover"
        }}
      />
      <Body2 onClick={() => props.handleDelete(props.src)} sx={{
        color: 'background: #5546A0;',
        borderBottom: '1px solid #5546A0;',
        width: 'fit-content',
        cursor: 'pointer'
      }}>
        Remove
      </Body2>
    </>

  )
} 