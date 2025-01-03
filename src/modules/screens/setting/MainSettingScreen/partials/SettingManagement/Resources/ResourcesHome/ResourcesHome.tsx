import { PageLayout } from '@flyksoft/modules/layouts/PageLayout/PageLayout';
import { ResourcesSideBar } from '../ResourcesSidebar/ResourcesSidebar';
import { HomePage } from './partials/HomePage/HomePage';

const ResourcesHome = () => {
  return (
    <>
      <PageLayout
        sidebar={<ResourcesSideBar />}
        page={<HomePage />}
      />
    </>
  );
};
export default ResourcesHome
