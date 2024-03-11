import { PageLayout } from "@flyksoft/modules/layouts/PageLayout/PageLayout"
import { ResourcesSideBar } from "../ResourcesSidebar/ResourcesSidebar"
import { AddGroupPage } from "./partials/AddGroupPage/AddGroupPage";

export const AddGroupResource = () => {
  return <PageLayout
    sidebar={<ResourcesSideBar />}
    page={<AddGroupPage />}
  />
};
