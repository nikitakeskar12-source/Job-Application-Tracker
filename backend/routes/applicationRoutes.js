

const express = require("express");
const router = express.Router();

const {
    getApplications,
    createApplication,
    updateApplication,
    deleteApplication
} = require("../controllers/applicationController");

// GET: Fetch all applications
router.get("/", getApplications);

// POST: Create a new application
router.post("/", createApplication);

// PUT: Update an application
router.put("/:id", updateApplication);

// DELETE: Delete an application
router.delete("/:id", deleteApplication);

module.exports = router;
