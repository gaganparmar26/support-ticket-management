const express = require("express");
const authMiddleware = require("../middleware/authMiddleware");

const {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
} = require("../controllers/ticketController");

const router = express.Router();

router.use(authMiddleware);

router.route("/")
  .post(createTicket)
  .get(getTickets);

router.route("/:id")
  .get(getTicketById)
  .put(updateTicket)
  .delete(deleteTicket);

module.exports = router;