import { SideBarSections } from './partials/SideBarSections/SideBarSections';
import { ArrowUp, AddProduct } from '@flyksoft/icons';
const sideBarArray = [
  {
    Icon: <ArrowUp />,
    name: 'Service',
    link: 'add',
    buttonText: 'Add Service',
    subSection: [
      {
        name: 'HAIRCUTS',
        Icon: <AddProduct />,
      },
      {
        name: 'NAILS',
        Icon: <AddProduct />,
        subs: [
          {
            name: 'Manicure',
            Icon: <ArrowUp />,
          },
          {
            name: 'Pedicure',
            Icon: <ArrowUp />,
          },
        ],
      },
    ],
  }
];
const SideBarSectionsArray = () => {
  return (
    <>
      {sideBarArray.map((sbEl) => (
        <SideBarSections sbEl={sbEl}></SideBarSections>
      ))}
    </>
  );
};

export default SideBarSectionsArray;
