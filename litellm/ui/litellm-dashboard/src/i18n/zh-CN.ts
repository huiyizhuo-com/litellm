import messages from "./locales/zh-CN.json";
import suppliers from "./suppliers/zh-CN.json";
import { withSuppliers } from "./suppliers/withSuppliers";

export default withSuppliers(messages, suppliers);
