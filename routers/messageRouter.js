const { Router } = require("express");
const { messages } = require("./indexRouter");
const { name } = require("ejs");

const messageRouter = new Router();

messageRouter.get("/new", (req, res) => {
  res.render("form", { title: "This is a form" });
});

messageRouter.get("/detail/:id", (req, res) => {
  const messageObj = messages[req.params.id];
  res.render("messageDetail", { message: messageObj });
});

messageRouter.post("/new", (req, res) => {
  console.log(req.body);
  const { user, message } = req.body;
  console.log(messages);
  messages.push({ user: user, text: message, added: new Date() });
  res.redirect("/");
});

module.exports = messageRouter;
