const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Survey = require('../models/Survey');
const Response = require('../models/Response');

// Create survey
router.post('/', auth, async (req, res) => {
  try {
    const survey = new Survey({ ...req.body, owner: req.user.id });
    await survey.save();
    res.json(survey);
  } catch (err) { console.error(err); res.status(500).send('Server error'); }
});

// Get surveys for user
router.get('/', auth, async (req, res) => {
  try {
    const surveys = await Survey.find({ owner: req.user.id });
    res.json(surveys);
  } catch (err) { console.error(err); res.status(500).send('Server error'); }
});

// Get survey by id (public)
router.get('/:id', async (req, res) => {
  try {
    const survey = await Survey.findById(req.params.id);
    if (!survey) return res.status(404).json({ msg: 'Survey not found' });
    res.json(survey);
  } catch (err) { console.error(err); res.status(500).send('Server error'); }
});

// Submit response
router.post('/:id/responses', async (req, res) => {
  try {
    const response = new Response({ survey: req.params.id, answers: req.body.answers });
    await response.save();
    // emit event for realtime updates
    req.io.emit('new-response', { surveyId: req.params.id });
    res.json({ msg: 'Response recorded' });
  } catch (err) { console.error(err); res.status(500).send('Server error'); }
});

// Get results / aggregate
router.get('/:id/results', auth, async (req, res) => {
  try {
    const survey = await Survey.findById(req.params.id);
    if (!survey) return res.status(404).json({ msg: 'Survey not found' });
    const responses = await Response.find({ survey: req.params.id });
    // simple aggregation: for each question, count options
    const stats = survey.questions.map(q => {
      if (q.type === 'multiple') {
        const counts = q.options.map(opt => 0);
        responses.forEach(r => {
          const ans = r.answers.find(a => a.questionId?.toString() === q._id.toString());
          if (ans) {
            const idx = q.options.indexOf(ans.value);
            if (idx >= 0) counts[idx]++;
          }
        });
        return { question: q.text, type: q.type, options: q.options, counts };
      } else {
        const texts = responses.map(r => {
          const ans = r.answers.find(a => a.questionId?.toString() === q._id.toString());
          return ans ? ans.value : null;
        }).filter(Boolean);
        return { question: q.text, type: q.type, responses: texts };
      }
    });
    res.json({ totalResponses: responses.length, stats });
  } catch (err) { console.error(err); res.status(500).send('Server error'); }
});

module.exports = router;
