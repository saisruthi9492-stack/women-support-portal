
const express = require("express");
const mongoose = require("mongoose");

const Resource = require("../models/Resource");
const authMiddleware = require("../middleware/authMiddleware");
const adminMiddleware = require("../middleware/adminMiddleware");

const router = express.Router();

// 1. GET ALL RESOURCES (Public)
router.get("/", async (req, res) => {
    try {
        const resources = await Resource.find().sort({ _id: -1 });
        res.status(200).json(resources);
    } catch (error) {
        res.status(500).json({
            message: "Unable to get resources"
        });
    }
});

// 2. GET RESOURCES BY CATEGORY (Public)
router.get("/category/:category", async (req, res) => {
    try {
        const resources = await Resource.find({
            category: req.params.category
        });

        res.status(200).json(resources);
    } catch (error) {
        res.status(500).json({
            message: "Unable to get category resources"
        });
    }
});

// 3. ADD RESOURCE (Admin only)
router.post("/", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const { title, description, category, contact, source } = req.body;

        if (!title || !description || !category) {
            return res.status(400).json({
                message: "Title, description and category are required"
            });
        }

        const resource = await Resource.create({
            title,
            description,
            category,
            contact,
            source
        });

        res.status(201).json({
            message: "Resource added successfully",
            resource
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 4. EDIT RESOURCE (Admin only)
router.put("/:id", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid resource ID"
            });
        }

        const { title, description, category, contact, source } = req.body;

        const resource = await Resource.findByIdAndUpdate(
            id,
            {
                title,
                description,
                category,
                contact,
                source
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!resource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        res.status(200).json({
            message: "Resource updated successfully",
            resource
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
});

// 5. DELETE RESOURCE (Admin only)
router.delete("/:id", authMiddleware, adminMiddleware, async (req, res) => {
    try {
        const { id } = req.params;

        if (!mongoose.Types.ObjectId.isValid(id)) {
            return res.status(400).json({
                message: "Invalid resource ID"
            });
        }

        const resource = await Resource.findByIdAndDelete(id);

        if (!resource) {
            return res.status(404).json({
                message: "Resource not found"
            });
        }

        res.status(200).json({
            message: "Resource deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: "Unable to delete resource"
        });
    }
});

module.exports = router;
