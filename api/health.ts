import { handleApiRequest } from "./_lib/router";
import { createVercelHandler } from "./_lib/vercelAdapter";

export default createVercelHandler(handleApiRequest);
