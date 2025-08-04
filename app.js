const express = require("express");
const { indexRouter } = require("./routers/indexRouter");
const messageRouter = require("./routers/messageRouter");
const path = require("path");
const app = express();
app.set("view engine", "ejs");
app.set("view files", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: true }));

app.use("/", indexRouter);
app.use("/message", messageRouter);

app.listen("3000", () => {
  console.log("app running on 3000");
});
