import EventSchema from "../Model/Events.js";

// CREATE Event
export const createEvents = async (req, res) => {
  try {
    const newData = new EventSchema(req.body);
    await newData.save(); // directly save the instance
    res.status(201).json(newData);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
};

// UPDATE Event
export const updateEvents = async (req, res) => {
  try {
    const { _id } = req.body;
    const updatedData = await EventSchema.findByIdAndUpdate(_id, req.body, { new: true });
    if (!updatedData) return res.status(404).json({ error: "Event not found" });
    res.status(200).json(updatedData);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
};

// DELETE Event
export const deleteEvents = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedData = await EventSchema.findByIdAndDelete(id);
    if (!deletedData) return res.status(404).json({ error: "Event not found" });
    res.status(200).json(deletedData);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
};

// FETCH all events
export const fetchEvents = async (req, res) => {
  try {
    const data = await EventSchema.find();
    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
};

// FETCH events for web (with optional API key protection)
export const fetchEventsForWeb = async (req, res) => {
  try {
    const data = await EventSchema.find();
    res.status(200).json(data);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: err.message });
  }
};
