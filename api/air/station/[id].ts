import { handleApiRequest } from "../../_lib/router.js";
import { createVercelHandler } from "../../_lib/vercelAdapter.js";

export default createVercelHandler(handleApiRequest);
