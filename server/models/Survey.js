const mongoose = require('mongoose');

const QuestionSchema = new mongoose.Schema({
  text: String,
  type: { type: String, enum: ['multiple', 'short'], default: 'multiple' },
  options: [String],
});

const SurveySchema = new mongoose.Schema({
  title: String,
  description: String,
  questions: [QuestionSchema],
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

module.exports = mongoose.model('Survey', SurveySchema);
