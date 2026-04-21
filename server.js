const http = require("http");
const fs = require("fs");

const PORT = process.env.PORT || 3000;

// lưu tạm vé (demo thôi, restart là mất)
let bookings = [];

const server = http.createServer((req, res) => {
  // ✅ Home (load HTML)
  if (req.method === "GET" && req.url === "/") {
    fs.readFile("index.html", (err, data) => {
      if (err) {
        res.writeHead(500);
        return res.end("Lỗi server");
      }
      res.writeHead(200, { "Content-Type": "text/html" });
      res.end(data);
    });
  }

  // ✅ API đặt vé
  else if (req.method === "POST" && req.url === "/book") {
    let body = "";

    req.on("data", chunk => {
      body += chunk.toString();
    });

    req.on("end", () => {
      try {
        const data = JSON.parse(body);

        // kiểm tra dữ liệu
        if (!data.phone || !data.email || !data.quantity) {
          res.writeHead(400);
          return res.end("Thiếu thông tin");
        }

        bookings.push(data);

        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ message: "Đặt vé thành công" }));
      } catch (e) {
        res.writeHead(400);
        res.end("Lỗi dữ liệu");
      }
    });
  }

  // ❌ route không tồn tại
  else {
    res.writeHead(404);
    res.end("Not Found");
  }
});

server.listen(PORT, () => {
  console.log("Server chạy tại cổng:", PORT);
});