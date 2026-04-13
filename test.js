const dotenv = require("dotenv");
dotenv.config({ debug: true });
console.log("現在工作目錄:", process.cwd());
console.log("ADMIN_USERNAME:", process.env.ADMIN_USERNAME);
console.log("ADMIN_PASSWORD:", process.env.ADMIN_PASSWORD);
console.log("PORT:", process.env.PORT);