const express = require("express");
const router = express.Router();
const ServiceProvider = require("../models/ServiceProvider");

// POST /providers - Create a new provider profile
router.post("/", async (req, res, next) => {
  try {
    const { fullName, email, phoneNumber, skillCategory, gender, address } =
      req.body;

    // Validate required fields
    if (!fullName || !email || !phoneNumber || !gender || !address) {
      return res.status(400).json({
        success: false,
        message: "Please provide all required fields",
      });
    }

    // Create new provider
    const provider = new ServiceProvider({
      fullName,
      email,
      phoneNumber,
      skillCategory,
      gender,
      address,
    });

    await provider.save();

    res.status(201).json({
      success: true,
      message: "Provider profile created successfully",
      data: provider,
    });
  } catch (error) {
    next(error);
  }
});

// GET /providers - Fetch all profiles (with optional skill filtering)
router.get("/", async (req, res, next) => {
  try {
    const { skill } = req.query;

    let query = {};
    if (skill) {
      query.skillCategory = skill;
    }

    const providers = await ServiceProvider.find(query);

    res.status(200).json({
      success: true,
      count: providers.length,
      data: providers,
    });
  } catch (error) {
    next(error);
  }
});

// GET /providers/:id - Fetch a specific provider by ID
router.get("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    const provider = await ServiceProvider.findById(id);

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider not found",
      });
    }

    res.status(200).json({
      success: true,
      data: provider,
    });
  } catch (error) {
    next(error);
  }
});

// PATCH /providers/:id - Update provider profile
router.patch("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;
    const { fullName, email, phoneNumber, skillCategory, gender, address } =
      req.body;

    // Find provider and update
    const provider = await ServiceProvider.findByIdAndUpdate(
      id,
      {
        fullName,
        email,
        phoneNumber,
        skillCategory,
        gender,
        address,
      },
      { new: true, runValidators: true },
    );

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Provider profile updated successfully",
      data: provider,
    });
  } catch (error) {
    next(error);
  }
});

// PATCH /providers/:id/verify - Verify a provider profile
router.patch("/:id/verify", async (req, res, next) => {
  try {
    const { id } = req.params;

    const provider = await ServiceProvider.findByIdAndUpdate(
      id,
      { isVerified: true },
      { new: true },
    );

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Provider verified successfully",
      data: provider,
    });
  } catch (error) {
    next(error);
  }
});

// DELETE /providers/:id - Remove a provider profile
router.delete("/:id", async (req, res, next) => {
  try {
    const { id } = req.params;

    const provider = await ServiceProvider.findByIdAndDelete(id);

    if (!provider) {
      return res.status(404).json({
        success: false,
        message: "Provider not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Provider profile deleted successfully",
      data: provider,
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
