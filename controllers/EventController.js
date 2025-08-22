const EventSchema = require("../Model/Events");

exports.createEvents = async (req, res) => {
  try {
    
    const newData = new EventSchema(req.body);
    await EventSchema.create(newData)
    console.log(EventSchema);
    res.status(201).json(newData);
  } catch (err) {
    console.log(err);
    res.status(400).json({ error: err.message });
  }
};


exports.updateEvents = async (req, res) => {
  try {
    const newData = new EventSchema(req.body);
    await EventSchema.findByIdAndUpdate(newData._id,newData,{ new: true });    
    res.status(201).json(newData);
  } catch (err) {
    console.log(err);
    res.status(400).json({ error: err.message });
  }
};

exports.deleteEvents = async (req, res) => {
  try {
    const newData = new EventSchema(req.body);
    await EventSchema.findByIdAndDelete(newData);     
    res.status(201).json(newData);
  } catch (err) {
    console.log(err);
    res.status(400).json({ error: err.message });
  }
};

exports.fetchEvents = async (req, res) => {
  try {
    const data = await EventSchema.find()
    res.status(201).json(data);
  } catch (err) {
    console.log(err);
    res.status(400).json({ error: err.message });
  }
};


exports.fetchEventsForWeb = async (req, res) => {
  try {
    const data = await EventSchema.find()
    res.status(201).json(data);
  } catch (err) {
    console.log(err);
    res.status(400).json({ error: err.message });
  }
};