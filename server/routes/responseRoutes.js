// const express = require("express");

// const router = express.Router();

// const {
//   submitResponse
// } = require("../controllers/responseController");

// router.post("/", submitResponse);

// module.exports = router;

const express = require("express");

const router = express.Router();

const {
  submitResponse,
  getResponses
} = require("../controllers/responseController");

router.post("/", submitResponse);

router.get("/:formId", getResponses);

module.exports = router;