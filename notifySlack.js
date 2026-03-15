const axios = require("axios");
module.exports.notifySlack = async (
  errorMessage = "Couldn't archive any content"
) => {
  let data = JSON.stringify({
    parserName: "FCONNECT-ARCHIVER",
    errorMessage: errorMessage,
  });
  console.log({data})
  let config = {
    method: "post",
    maxBodyLength: Infinity,
    url: "https://l66wzyi5acfuvl6dmsuswijz4q0fcxkj.lambda-url.us-east-1.on.aws/",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.SLACK_ACCESS_TOKEN}`,
    },
    data: data,
  };

  try {
    await axios(config);
    console.log("Message delivered successfully")
  } catch (error) {
    console.log("slack notification error: " + error.message);
  }
};
