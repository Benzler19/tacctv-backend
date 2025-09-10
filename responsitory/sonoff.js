const { client } = require("../service/mqtt");
const device = require("../controller/DeviceController");
const histry = require("../controller/DeviceHistoryController");

client.on("connect", () => {
  console.log("mqtt is connected");
  client.subscribe("tele/#");
  client.subscribe("tasmota/#");
});

client.on("message", async (topic, mqtt_payload) => {
  const split_topic = topic.split("/");
  if (split_topic[0] == "tele") {
    const topic_state = split_topic[2];
    const device_id = split_topic[1];
    const message = mqtt_payload.toString();

    console.log("topic is ", split_topic);

    switch (topic_state) {
      case "LWT":
        console.log(message);
        break;
      case "STATE":
        console.log("state " + device_id);
        const rec = JSON.parse(message);
        const data = {
          device_id,
          device_name: device_id,
          device_mac: rec.Wifi.BSSId,
          device_wifi_rssi: rec.Wifi.Signal,
          device_temp: 0,
        };
        await device.register(data);
        break;
      case "SENSOR":
        console.log("sensor " + device_id);
        const rec_sensor = JSON.parse(message);
        const data_format = {
          cam_voltage: rec_sensor.ENERGY.Voltage,
          cam_power: rec_sensor.ENERGY.Power,
          cam_current: rec_sensor.ENERGY.Current,
        };
        var id = await device.update_attributes(data_format, device_id);
        if (id) {
          await histry.store(data_format, id);
        }
        break;
      default:
        console.log("none command");
        break;
    }
  } else if (split_topic[0] == "tasmota") {
    const msg = mqtt_payload.toString();

    if (split_topic[3] == "config") {
      const msg_json = JSON.parse(msg);
      const device_id = msg_json.t;
      console.log(msg_json);
      console.log("this is config");

      var frm_data = {
        device_id,
        device_ip: msg_json.ip,
        device_temp: 0
      };
      console.log(frm_data)
      await device.register(frm_data);
    }

    // if (conf_topic == "config") {
    //   var frm_data = {
    //     device_id,
    //     device_ip: msg_json.payload.ip,
    //   };
    //   await device.register(frm_data);
    // }
    // case "config":
    //   var rec_config = JSON.parse(message);
    //   var frm_data = {
    //     device_id,
    //     device_ip: rec_config.payload.ip,
    //   };
    //   await device.register(frm_data);
    //   break;
  }
});
