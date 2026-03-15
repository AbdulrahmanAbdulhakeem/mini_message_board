const express = require("express");
const indexRouter = express.Router();

const messages = [
  {
    text: "Hi there!",
    user: "Amando",
    added: new Date(),
  },
  {
    text: "Hello World!",
    user: "Charles",
    added: new Date(),
  },
];

indexRouter.get("/", (req, res) => {
  res.render("index", { title: "Mini Message Board", messages: messages });
});

indexRouter.get("/new", (req, res) => {
  res.render("form");
});

indexRouter.post("/new", (req, res) => {
  const { name, message } = req.body;
  console.log(name, message);

  messages.push({ text: message, user: name, added: new Date() });
  res.redirect("/");
});

indexRouter.get("/message/:id", (req, res) => {
  const index = Number(req.params.id);
  res.render("message", {
    title: "Message Detail",
    message: {
      text: messages[index].text,
      user: messages[index].user,
      added: messages[index].added,
    },
  });
});

module.exports = indexRouter;
