const express = require("express");
const app = express();


app.get ("/", (req,res) => {
	res.send("Hello Kanishka Ji");
});

app.listen(3000, "0.0.0.0", () => {
	console.log("App running on Port 3000");
});
