import Model from "../Model/LiveSports.js";

export const create = async (req, res) => {
  try {
    const newData = new Model(req.body);
    await newData.save();
    res.status(201).json(newData);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error: error.message });
  }
};

export const get = async (req, res) => {
  try {
    const data = await Model.find();
    res.status(200).json(data);
  } catch (error) {
    console.log(error);
    res.status(400).json({ error: error.message });
  }
};

export const update = async (req, res) => {
  try {
    const { id } = req.params;

    const updateData = new Model(req.body);

    const updatedData = await Model.findByIdAndUpdate(id, updateData, {
      new: true,
      runValidators: true,
    });
    if (!updatedData)
      return res.status(404).json({ error: "LiveSports not found" });
    res.status(200).json(updatedData);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
};

export const deleteLiveSports = async (req, res) => {
  try {
    const { id } = req.params;    
    const deletedData = await Model.findByIdAndDelete(id);
    res.status(200).json(deletedData);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
};
