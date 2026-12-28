const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const isNonEmptyString = (value) => {
  return typeof value === "string" && value.trim().length > 0;
};

const isValidEmail = (value) => {
  return typeof value === "string" && EMAIL_PATTERN.test(value.trim());
};

module.exports = {
  isNonEmptyString,
  isValidEmail,
};
