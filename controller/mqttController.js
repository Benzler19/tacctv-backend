const device = require("./DeviceController");
const dev_history = require("./DeviceHistoryController");
const { client } = require("../service/mqtt");
require("dotenv").config();


const MQTT_TOPIC = process.env.MQTT_TOPIC;

client.on("connect", function () {
  console.log("MQTT Connect");
  client.subscribe(`${MQTT_TOPIC}/#`);
});

client.on("message", async function (topic, message) {
  const topic_arr = topic.split("/");
  console.log(topic_arr);
  if (topic_arr[0] == MQTT_TOPIC) {
    var res = message.toString();
    console.log("return data: ", JSON.parse(res));
    switch (topic_arr[2]) {
      case "config":
        console.log("in config topic");
        device.register(JSON.parse(res));
        break;

      case "state":
        console.log("in state topic");
        if (JSON.parse(res).lifetime) {
          console.log("lifetime");
          await device.lifetime(topic_arr[1]);
        } else {
          var id = await device.update_attributes(
            JSON.parse(res),
            topic_arr[1]
          );
          if (id) {
            dev_history.store(JSON.parse(res), id);
          } else {
            console.log("registered!!!");
            client.publish(
              `${MQTT_TOPIC}/${topic_arr[1]}/set`,
              '{"register": "1"}'
            );
          }
        }
        break;
      default:
        console.log("none command");
        break;
    }
  }
});
