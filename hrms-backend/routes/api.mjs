import express from 'express';
const apiRouter = express.Router();
import { failed } from '../app/Helper/response.mjs';



apiRouter.use((req, res, next) => {
    return failed(res, "API endpoint not found", 404);
});
export { apiRouter };
