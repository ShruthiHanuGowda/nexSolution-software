import { PageLayout } from '@flyksoft/modules/layouts/PageLayout/PageLayout';

import { ResourcesSideBar } from '../ResourcesSidebar/ResourcesSidebar';

import { AddEditPage } from './partials/AddEditPage/AddEditPage';

export const AddEditResource = (props: { edit: boolean }) => {
  return (
    <PageLayout
      sidebar={<ResourcesSideBar />}
      page={<AddEditPage edit={props.edit} />}
    />
  );
};
