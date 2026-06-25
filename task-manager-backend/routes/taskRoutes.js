const express =require("express");
const Task=require("../models/Task");
const authMiddleware=require("../middleware/authMiddleware");

const router=express.Router();
router.post("/", authMiddleware,
    async(req,res)=>{
        try{
            const{title,description}=req.body;
            const task=await
            Task.create({
                title,
                description,
                user: req.user.id
            });
            res.status(201).json(task);
        }
        catch(error){
            res.status(500).json({
                message: error.message
            });
        }
    }
);
router.get("/", authMiddleware, async (req, res) => {
    try {

        const tasks = await Task.find({
            user: req.user.id
        });

        res.json(tasks);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});
router.put("/:id", authMiddleware, async (req, res) => {
    try {

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        if (task.user.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Unauthorized"
            });
        }

        const updatedTask =
            await Task.findByIdAndUpdate(
                req.params.id,
                req.body,
                { new: true }
            );

        res.json(updatedTask);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});
router.delete("/:id", authMiddleware, async (req, res) => {
    try {

        const task = await Task.findById(req.params.id);

        if (!task) {
            return res.status(404).json({
                message: "Task not found"
            });
        }

        if (task.user.toString() !== req.user.id) {
            return res.status(403).json({
                message: "Unauthorized"
            });
        }

        await Task.findByIdAndDelete(req.params.id);

        res.json({
            message: "Task deleted successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
});
module.exports=router;