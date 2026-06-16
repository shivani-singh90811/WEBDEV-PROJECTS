const { SerialPort } = require('serialport');
const { ReadlineParser } = require('@serialport/parser-readline');
const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();
app.use(cors());
app.use(express.json());

let database = {
  motion: 0,
  light: 500,
  relay: 0,
  energySaved: 0,
  logs: []
};
const port = new SerialPort({
  path: 'COM4',   // Change to your COM
  baudRate: 9600
});

const parser = port.pipe(new ReadlineParser({ delimiter: '\r\n' }));

parser.on('data', (line) => {
  console.log("Arduino:", line);

  const parts = line.trim().split(",");

  if(parts.length === 3){
    database.motion = parseInt(parts[0]);
    database.light = parseInt(parts[1]);
    database.relay = parseInt(parts[2]);

    database.logs.unshift({
      time: new Date().toLocaleTimeString(),
      status: database.motion == 1 ? "Motion Detected" : "No Motion"
    });

    if(database.logs.length > 10){
      database.logs.pop();
    }
  }
});
setInterval(() => {
  if(database.relay === 0){
    database.energySaved += 0.001;
  }
},60000); // every 1 minute

app.get("/data", (req, res) => {
  res.json(database);
});

app.post("/update", (req, res) => {
  const { motion, light, relay } = req.body;

  database.motion = motion;
  database.light = light;
  database.relay = relay;

  if (motion === 1) {
    database.logs.unshift({
      time: new Date().toLocaleTimeString(),
      status: "Motion Detected"
    });
  }

  if (database.logs.length > 10) {
    database.logs.pop();
  }

  if (relay === 0) {
    database.energySaved += 1;
  }

  fs.writeFileSync("data.json", JSON.stringify(database));

  res.json({ message: "Updated" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});