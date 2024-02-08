import { useEffect, useState } from 'react';
import { SideBarSections } from './partials/SideBarSections/SideBarSections';
import { ArrowUp, AddProduct } from '@flyksoft/icons';
import { useGetServicesQuery } from 'apis/Service/serviceApi';

// const sideBarArray = [
//   {
//     Icon: <ArrowUp />,
//     name: 'Service',
//     link: 'add-service',
//     buttonText: 'Add Service',
//     subSection: [
//       {
//         name: 'HAIRCUTS',
//         Icon: <AddProduct />,
//         link: 'category/haircut/details',
//       },
//       {
//         name: 'NAILS',
//         Icon: <AddProduct />,
//         link: 'category/nails/details',
//         subs: [
//           {
//             name: 'Manicure',
//             Icon: <ArrowUp />,
//           },
//           {
//             name: 'Pedicure',
//             Icon: <ArrowUp />,
//           },
//         ],
//       },
//     ],
//   },
// ];
const SideBarSectionsArray = () => {
  const result = useGetServicesQuery();
  const [array, setArray] = useState([]);
  useEffect(() => {
    let mynextArray = result?.data?.results || [];
    mynextArray = mynextArray.map((el) => {
      return {
        ...el,
        link: `category/${el.name}/details`,
        Icon: <AddProduct />,
        subs: el?.services?.map((sub) => ({ ...sub, Icon: <ArrowUp /> })),
      };
    });
    setArray([
      {
        Icon: <ArrowUp />,
        name: 'Service',
        link: 'add-service',
        buttonText: 'Add Service',
        subSection: mynextArray,
      },
    ]);
  }, [result?.data?.results]);
  return (
    <>
      {array?.map((sbEl, index) => (
        <SideBarSections key={index} sbEl={sbEl}></SideBarSections>
      ))}
    </>
  );
};

export default SideBarSectionsArray;
