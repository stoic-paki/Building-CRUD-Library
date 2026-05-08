import express from 'express';
import { handleBookStoreController } from '../controller/bookController.js';

const router = express.Router();

router.post("/addbook", handleBookStoreController);
// router.get("/getbooks", );
// router.get("/getbook/:id", );
// router.put("/updatebook/:id", );
// router.delete("/deletebook/:id", );

export default router;