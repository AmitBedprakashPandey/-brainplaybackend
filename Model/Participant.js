const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  type: { type: String, enum: ['team', 'individual', null], default: null }
});

const mailLogSchema = new mongoose.Schema({
  subject: String,
  message: String,
  status: { type: String, enum: ['otp', 'success', 'reject', 'cancel', 'postpone', 'other'] },
  sentAt: { type: Date, default: Date.now }
});

const participantSchema = new mongoose.Schema({
  fullName: { type: String, required: true, trim: true },
  emailAddress: {
    type: String,
    required: true,
    trim: true,
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please enter a valid email address']
  },
  age: { type: Number, required: true, min: 1 },
  class: { type: String, required: true },
  category: { type: String, required: true },
  schoolName: { type: String, required: true },
  profilePhoto: {
    type: String,
    validate: {
      validator: function (value) {
        if (!value) return true;
        return /^data:image\/(jpeg|jpg|png);base64,[A-Za-z0-9+/=]+$/.test(value);
      },
      message: 'Invalid Base64 image format'
    },
    default: null
  },
  academicCompetitions: { type: [eventSchema], default: [] },
  sportsTournaments: { type: [eventSchema], default: [] },
  totalAmount: { type: Number, default: 0 },
  termsAccepted: { type: Boolean, required: true },

   mailHistory: [mailLogSchema],

}, { timestamps: true });

participantSchema.pre('save', function (next) {
  const academicTotal = this.academicCompetitions.reduce((sum, e) => sum + e.price, 0);
  const sportsTotal = this.sportsTournaments.reduce((sum, e) => sum + e.price, 0);
  this.totalAmount = academicTotal + sportsTotal;
  next();
});

module.exports = mongoose.model('Participant', participantSchema);
