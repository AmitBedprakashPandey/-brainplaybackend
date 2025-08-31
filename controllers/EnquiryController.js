import EnquiryModel from "../Model/EnquiryForm.js";

// Create Enquiry
export const createEnquiry = async (req, res) => {
  try {
    console.log(req.body);
    const newData = await EnquiryModel.create(req.body);
    return res.status(201).json({
      success: true,
      message: "Enquiry created successfully",
      data: newData
    });
  } catch (err) {
    console.error("Create Enquiry Error:", err);
    return res.status(400).json({
      success: false,
      message: "Failed to create enquiry",
      error: err.message
    });
  }
};

// Update Enquiry
export const updateEnquiry = async (req, res) => {
  try {
    const { id } = req.params;
    const updatedData = await EnquiryModel.findByIdAndUpdate(id, req.body, { new: true });

    if (!updatedData) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Enquiry updated successfully",
      data: updatedData
    });
  } catch (err) {
    console.error("Update Enquiry Error:", err);
    return res.status(400).json({
      success: false,
      message: "Failed to update enquiry",
      error: err.message
    });
  }
};

// Delete Enquiry
export const deleteEnquiry = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedData = await EnquiryModel.findByIdAndDelete(id);

    if (!deletedData) {
      return res.status(404).json({
        success: false,
        message: "Enquiry not found"
      });
    }

    return res.status(200).json({
      success: true,
      message: "Enquiry deleted successfully",
      data: deletedData
    });
  } catch (err) {
    console.error("Delete Enquiry Error:", err);
    return res.status(400).json({
      success: false,
      message: "Failed to delete enquiry",
      error: err.message
    });
  }
};

// Fetch All Enquiries
export const fetchEnquiry = async (req, res) => {
  try {
    const data = await EnquiryModel.find();
    return res.status(200).json({
      success: true,
      message: "Enquiries fetched successfully",
      count: data.length,
      data
    });
  } catch (err) {
    console.error("Fetch Enquiries Error:", err);
    return res.status(400).json({
      success: false,
      message: "Failed to fetch enquiries",
      error: err.message
    });
  }
};
