import { PageLayout } from "@flyksoft/modules/layouts/PageLayout/PageLayout"
import { ResourcesSideBar } from "../ResourcesSidebar/ResourcesSidebar"
import { AddGroupPage } from "./partials/AddGroupPage/AddGroupPage";

const AddGroupResource = (props: { edit: boolean }) => {
  return <PageLayout
    sidebar={<ResourcesSideBar />}
    page={<AddGroupPage edit={props.edit} />}
  />
};

export default AddGroupResource;