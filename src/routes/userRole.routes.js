const express = require("express");
const router = express.Router();

// const controller = require("../controllers/userRole.controller");
const controller =require("../controller/userRole.controller");

router.post("/assign-role", controller.create);

module.exports = router;