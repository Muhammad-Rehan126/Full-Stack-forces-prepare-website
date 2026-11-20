import LiveVacancy from "../models/LiveVacancy.js";

// @desc    Get all live vacancies (optional ?force=army filter)
// @route   GET /api/vacancies
export const getVacancies = async (req, res, next) => {
  try {
    const filter = req.query.force ? { forceId: req.query.force } : {};
    const vacancies = await LiveVacancy.find(filter).sort({ createdAt: -1 });
    res.json(vacancies);
  } catch (error) {
    next(error);
  }
};

// @desc    Add a new live vacancy
// @route   POST /api/vacancies
export const createVacancy = async (req, res, next) => {
  try {
    const newVacancy = await LiveVacancy.create(req.body);
    res.status(201).json(newVacancy);
  } catch (error) {
    next(error);
  }
};