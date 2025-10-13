import Model from "../Model/TestRoom.js";

export const createTestRoom = async (req, res) => {
  try {
    const newData = new Model(req.body);
    await newData.save();

    res.status(201).json(newData);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
};

export const getTestRoom = async (req, res) => {
  try {
    const data = await Model.find();
    res.status(200).json(data);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: error.message });
  }
};

export const getTestRoomWithoutQuestions = async (req, res) => {
  try {
    const data = await Model.find().select("-questions");
    res.status(200).json(data);
  } catch (error) {
    console.error(error);
    res.status(400).json({ error: error.message });
  }
};

export const updateTestRoom = async (req, res) => { 
  try {
    const updateData = new Model(req.body);
    const updatedData = await Model.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );
    if (!updatedData)
      return res.status(404).json({ error: "TestRoom not found" });
    res.status(200).json(updatedData);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
};

export const deleteTestRoom = async (req, res) => {
  try {
    const { id } = req.params;
    const deletedData = await Model.findByIdAndDelete(id);
    res.status(200).json(deletedData);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
};

export const getTestRoomById = async (req, res) => {
  try {
    const data = await Model.findById(req.params.id).select("questions");
    console.log(data);

    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error: error.message });
  }
};
