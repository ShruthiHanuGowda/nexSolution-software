import { ResourcesSideBar } from '../ResourcesSidebar/ResourcesSidebar';
import { PageLayout } from '@flyksoft/modules/layouts/PageLayout/PageLayout';
import { HomePage } from './partials/HomePage/HomePage';

export const ResourcesHome = () => {
  return (
    <>
      <PageLayout
        sidebar={<ResourcesSideBar />}
        page={<HomePage />}
      />
    </>
  );
};
