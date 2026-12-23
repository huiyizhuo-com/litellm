import messages from "./locales/en.json";
import suppliers from "./suppliers/en.json";
import { withSuppliers } from "./suppliers/withSuppliers";

export default withSuppliers(messages, suppliers);
