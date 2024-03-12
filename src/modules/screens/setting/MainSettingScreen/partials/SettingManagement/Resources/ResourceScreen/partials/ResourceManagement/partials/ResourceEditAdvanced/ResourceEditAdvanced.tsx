import { PageLayout } from "@flyksoft/modules/layouts/PageLayout/PageLayout"
import { ResourcesSideBar } from "../../../../../ResourcesSidebar/ResourcesSidebar";
import { ResourceEditAdvancedPage } from "./partials/ResourceEditAdvancedPage/ResourceEditAdvancedPage";

export const AddGroupResource = () => {
  return <PageLayout
    sidebar={<ResourcesSideBar />}
    page={<ResourceEditAdvancedPage />}
  />
};
