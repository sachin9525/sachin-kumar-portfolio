import { handleContactSubmission } from '../backend/src/controllers/contactController.js';

export default async function handler(req, res) {
  return handleContactSubmission(req, res);
}
