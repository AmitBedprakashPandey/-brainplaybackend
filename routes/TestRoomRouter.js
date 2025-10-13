import {createTestRoom,getTestRoom,updateTestRoom,deleteTestRoom,getTestRoomWithoutQuestions, getTestRoomById} from "../controllers/TestRoomController.js";
import express from "express";

const router = express.Router();

router.post("/",createTestRoom);
router.get("/get",getTestRoomWithoutQuestions);
router.get("/",getTestRoom);
router.put("/:id",updateTestRoom);
router.delete("/:id",deleteTestRoom);
router.get("/:id",getTestRoomById);

export default router;