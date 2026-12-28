require("dotenv").config();

const BASE_URL = `http://localhost:${process.env.PORT || 5000}`;
const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;

let authToken = "";
let createdTicketId = "";
let passedAssertions = 0;

const assert = (condition, description) => {
  if (!condition) {
    throw new Error(description);
  }

  passedAssertions += 1;
  console.log(`PASS: ${description}`);
};

const request = async (path, options = {}) => {
  const headers = {
    "Content-Type": "application/json",
    ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers,
  });

  const responseText = await response.text();
  let data = {};

  try {
    data = responseText ? JSON.parse(responseText) : {};
  } catch {
    throw new Error(`The API returned an invalid JSON response for ${path}`);
  }

  return { response, data };
};

const runTests = async () => {
  assert(
    Boolean(ADMIN_EMAIL && ADMIN_PASSWORD),
    "Admin credentials are configured",
  );

  const health = await request("/api/health");
  assert(health.response.ok && health.data.success, "API health check");

  const unauthenticatedRead = await request("/api/tickets");
  assert(
    unauthenticatedRead.response.status === 401,
    "Unauthenticated ticket access is blocked",
  );

  const unauthenticatedCreate = await request("/api/tickets", {
    method: "POST",
    body: JSON.stringify({ subject: "Should not be created" }),
  });
  assert(
    unauthenticatedCreate.response.status === 401,
    "Unauthenticated ticket creation is blocked",
  );

  const missingCredentials = await request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email: ADMIN_EMAIL }),
  });
  assert(
    missingCredentials.response.status === 400,
    "Login rejects missing passwords",
  );

  const invalidLogin = await request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({
      email: ADMIN_EMAIL,
      password: `${ADMIN_PASSWORD}-invalid`,
    }),
  });
  assert(
    invalidLogin.response.status === 401,
    "Login rejects incorrect credentials",
  );

  const login = await request("/api/auth/login", {
    method: "POST",
    body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }),
  });
  assert(login.response.ok && login.data.token, "Admin login succeeds");
  authToken = login.data.token;

  const initialTickets = await request("/api/tickets");
  assert(
    initialTickets.response.ok && Array.isArray(initialTickets.data.data),
    "Tickets can be fetched",
  );

  const invalidFilter = await request("/api/tickets?status=Unknown");
  assert(
    invalidFilter.response.status === 400,
    "Unknown status filters are rejected",
  );

  const missingTicketFields = await request("/api/tickets", {
    method: "POST",
    body: JSON.stringify({ customerName: "Incomplete ticket" }),
  });
  assert(
    missingTicketFields.response.status === 400,
    "Ticket creation rejects missing required fields",
  );

  const invalidEmail = await request("/api/tickets", {
    method: "POST",
    body: JSON.stringify({
      customerName: "Test Customer",
      customerEmail: "not-an-email",
      subject: "Invalid email test",
      description: "This ticket should not be saved.",
      priority: "Low",
    }),
  });
  assert(
    invalidEmail.response.status === 400,
    "Ticket creation rejects invalid email addresses",
  );

  const invalidPriority = await request("/api/tickets", {
    method: "POST",
    body: JSON.stringify({
      customerName: "Test Customer",
      customerEmail: "valid@example.com",
      subject: "Invalid priority test",
      description: "This ticket should not be saved.",
      priority: "Urgent",
    }),
  });
  assert(
    invalidPriority.response.status === 400,
    "Ticket creation rejects unsupported priorities",
  );

  const uniqueValue = Date.now();
  const created = await request("/api/tickets", {
    method: "POST",
    body: JSON.stringify({
      customerName: "Automated Test",
      customerEmail: `test${uniqueValue}@example.com`,
      subject: "Automated API Test",
      description: "Temporary ticket created by the smoke test.",
      priority: "High",
    }),
  });

  assert(
    created.response.status === 201 && created.data.data?._id,
    "A valid ticket can be created",
  );
  createdTicketId = created.data.data._id;

  assert(
    created.data.data.status === "Open",
    "New tickets default to Open status",
  );

  const details = await request(`/api/tickets/${createdTicketId}`);
  assert(
    details.response.ok && details.data.data?._id === createdTicketId,
    "Ticket details can be fetched",
  );

  const invalidId = await request("/api/tickets/not-a-valid-id");
  assert(
    invalidId.response.status === 400,
    "Invalid ticket IDs are rejected",
  );

  const emptyUpdate = await request(`/api/tickets/${createdTicketId}`, {
    method: "PUT",
    body: JSON.stringify({}),
  });
  assert(
    emptyUpdate.response.status === 400,
    "Empty ticket updates are rejected",
  );

  const invalidStatus = await request(`/api/tickets/${createdTicketId}`, {
    method: "PUT",
    body: JSON.stringify({ status: "Waiting" }),
  });
  assert(
    invalidStatus.response.status === 400,
    "Unsupported ticket statuses are rejected",
  );

  const updated = await request(`/api/tickets/${createdTicketId}`, {
    method: "PUT",
    body: JSON.stringify({ status: "In Progress" }),
  });
  assert(
    updated.response.ok && updated.data.data?.status === "In Progress",
    "Ticket status can be updated",
  );

  const filtered = await request("/api/tickets?status=In%20Progress");
  assert(
    filtered.response.ok &&
      filtered.data.data.some((ticket) => ticket._id === createdTicketId),
    "Status filtering returns matching tickets",
  );

  const deleted = await request(`/api/tickets/${createdTicketId}`, {
    method: "DELETE",
  });
  assert(deleted.response.ok, "Ticket can be deleted");
  createdTicketId = "";

  const deletedTicket = await request(`/api/tickets/${details.data.data._id}`);
  assert(
    deletedTicket.response.status === 404,
    "Deleted tickets are no longer available",
  );

  console.log(`\nALL API TESTS PASSED (${passedAssertions} assertions)`);
};

runTests()
  .catch((error) => {
    console.error("\nAPI TEST FAILED:", error.message);
    process.exitCode = 1;
  })
  .finally(async () => {
    if (createdTicketId && authToken) {
      try {
        await request(`/api/tickets/${createdTicketId}`, { method: "DELETE" });
        console.log("Cleanup: temporary test ticket removed.");
      } catch {
        console.error("Cleanup warning: remove the temporary test ticket manually.");
      }
    }
  });
