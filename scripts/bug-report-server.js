const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const port = Number(process.env.BUG_REPORT_PORT || 5189);
const rootDir = path.resolve(__dirname, "..");
const diagnosticsDir = path.join(rootDir, ".diagnostics");
const bugReportsDir = path.join(diagnosticsDir, "bug-reports");
const bugReportIndexFile = path.join(bugReportsDir, "index.ndjson");

fs.mkdirSync(bugReportsDir, { recursive: true });

function readJsonRequest(request, response, callback) {
  let body = "";
  request.setEncoding("utf8");
  request.on("data", (chunk) => {
    body += chunk;
    if (body.length > 24 * 1024 * 1024) {
      request.destroy(new Error("payload too large"));
    }
  });
  request.on("end", () => {
    try {
      callback(JSON.parse(body || "{}"));
    } catch (error) {
      response.writeHead(400, { "Content-Type": "application/json" });
      response.end(JSON.stringify({ error: error.message }));
    }
  });
}

function createSafeStamp(date = new Date()) {
  return date.toISOString()
    .replace(/\.\d{3}Z$/u, "Z")
    .replace(/[:.]/gu, "-");
}

function createShortId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
}

function writeBugReport(payload, request, response) {
  const receivedAt = new Date().toISOString();
  const bugId = payload.bugId || createShortId();
  const fileName = `${createSafeStamp(new Date(receivedAt))}-${bugId}.json`;
  const reportFile = path.join(bugReportsDir, fileName);
  const record = {
    receivedAt,
    bugId,
    remoteAddress: request.socket.remoteAddress,
    ...payload
  };

  fs.writeFileSync(reportFile, `${JSON.stringify(record, null, 2)}\n`, "utf8");
  fs.appendFileSync(bugReportIndexFile, `${JSON.stringify({
    receivedAt,
    bugId,
    file: reportFile,
    href: payload.href || "",
    summary: payload.summary || "",
    affiliation: payload.affiliation || ""
  })}\n`, "utf8");

  response.writeHead(200, { "Content-Type": "application/json" });
  response.end(JSON.stringify({ ok: true, bugId, file: reportFile, index: bugReportIndexFile }));
}

const server = http.createServer((request, response) => {
  response.setHeader("Access-Control-Allow-Origin", "*");
  response.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
  response.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (request.method === "OPTIONS") {
    response.writeHead(204);
    response.end();
    return;
  }

  if (request.method !== "POST" || request.url !== "/bug-report") {
    response.writeHead(404, { "Content-Type": "application/json" });
    response.end(JSON.stringify({ error: "not found" }));
    return;
  }

  readJsonRequest(request, response, (payload) => {
    writeBugReport(payload, request, response);
  });
});

server.listen(port, "0.0.0.0", () => {
  console.log(`Bug report sink listening on http://0.0.0.0:${port}/bug-report`);
  console.log(`Writing bug reports to ${bugReportsDir}`);
});
