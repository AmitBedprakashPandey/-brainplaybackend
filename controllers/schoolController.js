const School = require("../Model/School");

// CREATE School
exports.createSchool = async (req, res) => {
  try {    
    // console.log(req.body);
    
    const school = new School(req.body);
    await School.create(school);
    res.status(201).json(school);
  } catch (err) {
    console.log(err);
    
    res.status(400).json({ error: err.message });
  }
};

// READ - Get all schools
exports.getSchools = async (req, res) => {
  try {
    const schools = await School.find();
    res.json(schools);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// READ - Get single school
exports.getSchool = async (req, res) => {
  try {
    const school = await School.findById(req.params.id);
    if (!school) return res.status(404).json({ error: "School not found" });
    res.json(school);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE School
exports.updateSchool = async (req, res) => {
  try {
    const updated = await School.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );
    if (!updated) return res.status(404).json({ error: "School not found" });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE School
exports.deleteSchool = async (req, res) => {
  try {
    const deleted = await School.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: "School not found" });
    res.json({ message: "School deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get schools by status
exports.getSchoolsByStatus = async (req, res) => {
  try {
    const { status } = req.params;
    const schools = await School.find({ status });
    res.json(schools);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get active schools
exports.getActiveSchools = async (req, res) => {
  try {
    const schools = await School.find({ status: "active" });
    res.json(schools);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};