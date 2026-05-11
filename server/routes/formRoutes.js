// // const express = require("express");

// // const router = express.Router();

// // const {
// //   createForm,
// //   getForms
// // } = require("../controllers/formController");

// // router.post("/", createForm);

// // router.get("/", getForms);

// // module.exports = router;

// const express = require("express");

// const router = express.Router();

// const {
//   createForm,
//   getForms,
//   getSingleForm
// } = require("../controllers/formController");

// router.post("/", createForm);

// router.get("/", getForms);

// router.get("/:id", getSingleForm);

// module.exports = router;

// const express = require("express");

// const router = express.Router();

// const {
//   createForm,
//   getForms,
//   getSingleForm,
//   deleteForm
// } = require("../controllers/formController");

// router.post("/", createForm);

// router.get("/", getForms);

// router.get("/:id", getSingleForm);

// router.delete("/:id", deleteForm);

// module.exports = router;

const express = require("express");

const router = express.Router();

const {
  createForm,
  getForms,
  getSingleForm,
  deleteForm
} = require("../controllers/formController");

router.post("/", createForm);

router.get("/", getForms);

router.get("/:id", getSingleForm);

router.delete("/:id", deleteForm);

module.exports = router;