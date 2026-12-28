const mongoose = require("mongoose");
const Ticket = require("../models/Ticket");
const { TICKET_STATUSES, TICKET_PRIORITIES } = require("../constants/tickets");
const { isNonEmptyString, isValidEmail } = require("../utils/validation");

const ALLOWED_UPDATE_FIELDS = [
  "customerName",
  "customerEmail",
  "subject",
  "description",
  "priority",
  "status",
];

const sendError = (res, statusCode, message) => {
  return res.status(statusCode).json({ success: false, message });
};

const isValidTicketId = (ticketId) => mongoose.isValidObjectId(ticketId);

const findTicketForUser = (ticketId, userId) => {
  return Ticket.findOne({ _id: ticketId, createdBy: userId });
};

const createTicket = async (req, res, next) => {
  try {
    const {
      customerName,
      customerEmail,
      subject,
      description,
      priority = "Medium",
    } = req.body || {};

    const requiredFields = [customerName, customerEmail, subject, description];
    if (!requiredFields.every(isNonEmptyString)) {
      return sendError(res, 400, "All required fields must be provided");
    }

    if (!isValidEmail(customerEmail)) {
      return sendError(res, 400, "Please provide a valid email address");
    }

    if (!TICKET_PRIORITIES.includes(priority)) {
      return sendError(res, 400, "Invalid ticket priority");
    }

    const ticket = await Ticket.create({
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim().toLowerCase(),
      subject: subject.trim(),
      description: description.trim(),
      priority,
      createdBy: req.user._id,
    });

    return res.status(201).json({
      success: true,
      message: "Ticket created successfully",
      data: ticket,
    });
  } catch (error) {
    return next(error);
  }
};

const getTickets = async (req, res, next) => {
  try {
    const { status } = req.query;

    if (status && status !== "All" && !TICKET_STATUSES.includes(status)) {
      return sendError(res, 400, "Invalid ticket status filter");
    }

    const filter = { createdBy: req.user._id };
    if (status && status !== "All") filter.status = status;

    const tickets = await Ticket.find(filter).sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      count: tickets.length,
      data: tickets,
    });
  } catch (error) {
    return next(error);
  }
};

const getTicketById = async (req, res, next) => {
  try {
    if (!isValidTicketId(req.params.id)) {
      return sendError(res, 400, "Invalid ticket ID");
    }

    const ticket = await findTicketForUser(req.params.id, req.user._id);
    if (!ticket) return sendError(res, 404, "Ticket not found");

    return res.status(200).json({ success: true, data: ticket });
  } catch (error) {
    return next(error);
  }
};

const buildTicketUpdates = (requestBody) => {
  const updates = {};

  for (const field of ALLOWED_UPDATE_FIELDS) {
    const value = requestBody[field];
    if (value === undefined) continue;

    if (["customerName", "customerEmail", "subject", "description"].includes(field)) {
      if (!isNonEmptyString(value)) {
        return { error: `${field} cannot be empty` };
      }
      updates[field] = value.trim();
      continue;
    }

    if (typeof value !== "string") {
      return { error: `Invalid ${field}` };
    }

    updates[field] = value;
  }

  if (updates.customerEmail) {
    updates.customerEmail = updates.customerEmail.toLowerCase();

    if (!isValidEmail(updates.customerEmail)) {
      return { error: "Please provide a valid email address" };
    }
  }

  if (updates.priority && !TICKET_PRIORITIES.includes(updates.priority)) {
    return { error: "Invalid ticket priority" };
  }

  if (updates.status && !TICKET_STATUSES.includes(updates.status)) {
    return { error: "Invalid ticket status" };
  }

  if (Object.keys(updates).length === 0) {
    return { error: "At least one valid field is required" };
  }

  return { updates };
};

const updateTicket = async (req, res, next) => {
  try {
    if (!isValidTicketId(req.params.id)) {
      return sendError(res, 400, "Invalid ticket ID");
    }

    const { updates, error } = buildTicketUpdates(req.body || {});
    if (error) return sendError(res, 400, error);

    const ticket = await Ticket.findOneAndUpdate(
      { _id: req.params.id, createdBy: req.user._id },
      { $set: updates },
      { returnDocument: "after", runValidators: true },
    );

    if (!ticket) return sendError(res, 404, "Ticket not found");

    return res.status(200).json({
      success: true,
      message: "Ticket updated successfully",
      data: ticket,
    });
  } catch (error) {
    return next(error);
  }
};

const deleteTicket = async (req, res, next) => {
  try {
    if (!isValidTicketId(req.params.id)) {
      return sendError(res, 400, "Invalid ticket ID");
    }

    const ticket = await Ticket.findOneAndDelete({
      _id: req.params.id,
      createdBy: req.user._id,
    });

    if (!ticket) return sendError(res, 404, "Ticket not found");

    return res.status(200).json({
      success: true,
      message: "Ticket deleted successfully",
    });
  } catch (error) {
    return next(error);
  }
};

module.exports = {
  createTicket,
  getTickets,
  getTicketById,
  updateTicket,
  deleteTicket,
};
