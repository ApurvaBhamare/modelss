// const { UserRole } = require("../models");
exports.assignRole = async (req, res) => {
  res.json({
    message: "API Working"
  });
};

exports.create = async (req, res) => {
  try {
    const data = await UserRole.create(req.body);

    res.status(201).json({
      success: true,
      data
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};