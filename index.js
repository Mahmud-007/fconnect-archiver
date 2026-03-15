const fs = require("fs");
require("dotenv").config();

const { getFileName } = require("./getFileName");
const { deleteTailEndData } = require("./deleteTailEndData");
const { upload } = require("./upload");
const { getLastContent } = require("./getLastContent.js");
const { notifySlack } = require("./notifySlack");
const { getTailEndData } = require("./getTailEndData");

// const index = "content";
const indices = [
  "content",
  "cricket-content",
  "usa-content",
  "non-soccer-content",
];
// let from = "2017-02-28T01:00:17.000ZZ";
// let to = "2023-01-01T01:00:17.000ZZ";
let archiveSummery = "";

const invoke = async (index) => {
  const lastData = await getLastContent(index);
  let from = lastData[0]._source.published_on.split("T")[0] + "T00:00:00Z";
  let to = new Date(from);
  to.setDate(to.getDate() + 1);
  to = to.toISOString();
  console.log({ from, to });
//   const data = await getTailEndData(index, from, to);
//   const fileName = getFileName(from, to, index);
//   console.log({ fileName });
//   archiveSummery += `${data.length} --> ${fileName} `;

//   const jsonString = JSON.stringify(data, null, 2);
//   fs.writeFile(`output/${fileName}`, jsonString, (err) => {
//     if (err) {
//       console.error("Error writing file:", err);
//       return;
//     }
//     console.log("JSON data is saved.");
//   });
//   await upload("fconnect-archive", fileName, data);
  await deleteTailEndData(index, from, to);
};
const call = async () => {
  for (let i = 0; i < indices.length; i++) {
    console.log(`${indices[i]} th run`);
    await invoke(indices[i]);
  }
};
const execute = async () => {
  await call();
//   await notifySlack(archiveSummery);
console.log({archiveSummery});
};
execute();
exports.handler = async (event, context) => {
  context.callbackWaitsForEmptyEventLoop = false;

  await execute();
  return {
    statusCode: 200,
    body: archiveSummery,
  };
};
