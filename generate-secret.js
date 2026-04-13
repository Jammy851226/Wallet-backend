const crypto = require("crypto");

// 生成 48 bytes 的隨機字串並轉成 base64
const secret = crypto.randomBytes(48).toString("base64");

console.log(secret);