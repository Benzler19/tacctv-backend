const express = require("express");
const router = express.Router();
const mqttclient = require("../controller/mqttController");
const dev = require("../controller/DeviceController");
const { verifytoken } = require("../middleware/authentication");
const { Device } = require("../models");
const history = require("../controller/DeviceHistoryController");
const locade = require("../controller/LocationalController");
const site = require("../controller/SiteController");
const user = require("../controller/UserController");
const auth = require("../controller/auth/authController");
const province = require('../controller/ProvinceController')
const district = require('../controller/DistrictController')
const subdistrict = require('../controller/SubDistrictController');
const address = require('../controller/AddressController')
const issueType = require('../controller/Issue_type_table')
const issueHistory = require('../controller/issue_history_table')

router.get("/test", async (req, res) => {
  try {
    const device = await new Device();
    device.dev_name = "Benzlong";
    if (await device.save()) {
      console.log("success");
    }
  } catch (error) {}
});

router.post("/login", auth.login);

router.use(verifytoken);
router.get("/device", dev.index);
router.get("/device/:id", dev.find);
router.put("/device/:id", dev.update_type);
router.delete("/device/:id", dev.destroy);
router.get("/getdeviceSite", dev.allofsite);

router.get("/history", history.index);
router.get("/history/:id/:limits", history.findLimit);
router.get("/historyavg/:id", history.avg_table);

router.get("/location", locade.index);
router.post("/location", locade.store);
router.get("/location/:id", locade.find);
router.put("/location:id", locade.update);
router.delete("/location/:id", locade.destroy);

router.get("/site", site.index);
router.post("/site", site.store);
router.get("/site/:id", site.find);
router.put('/site/:id', site.update);
router.delete('/site/:id', site.destroy);

router.get('/province',province.index)
router.get('/province/:id',province.find)

router.get('/district',district.index)
router.get('/district/:id',district.find)

router.get('/sub_district',subdistrict.index)
router.get('/sub_district/:id',subdistrict.find)

router.get('/address',address.index)
router.get('/address/:id',address.find)
router.post('/address',address.store)
router.delete('/address/:id',address.destroy)
router.put('/address/:address_table_uuid',address.update)

router.get("/user", user.index);
router.post("/user", user.store);
router.get("/user/:id", user.find);
router.put("/user/:id", user.update);
router.delete("/user/:id", user.destroy);

router.get("/avg_power", history.avg_power);
router.get("/avg_network", history.avg_network);

router.get("/issue_type", issueType.index);

router.get("/issue_history", issueHistory.index);
router.get("/issue_history_latest", issueHistory.latest);
router.get("/issue_history/:id", issueHistory.find);
router.post("/issue_history", issueHistory.store);
router.put("/issue_history/:id", issueHistory.update);
router.delete("/issue_history/:id", issueHistory.destroy);
router.get("/issue_has_device/:id", issueHistory.findIssueHasDevice);
router.get("/count_issue/:id", issueHistory.countIssueNamesLastSevenDays);
router.post("/count_six_month_ago",issueHistory.countIssueNamesLastSixMonth)

module.exports = router;
