const mongoose = require('mongoose');

const AnswerSchema = new mongoose.Schema({
  questionId: mongoose.Schema.Types.ObjectId,
  value: mongoose.Schema.Types.Mixed, // string or selected option
});

const ResponseSchema = new mongoose.Schema({
  survey: { type: mongoose.Schema.Types.ObjectId, ref: 'Survey' },
  answers: [AnswerSchema],
}, { timestamps: true });

module.exports = mongoose.model('Response', ResponseSchema);
