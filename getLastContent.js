const axios = require("axios");

module.exports.getLastContent = async (index) => {
  var data = JSON.stringify({
    size: 1,
    query: {
      match_all: {},
    },
    sort: [
      {
        published_on: {
          order: "asc",
        },
      },
    ],
  });
  var config = {
    method: "get",
    url: `${process.env.ELASTICSEARCH_URL}/${index}/_search`,
    headers: {
      Authorization: `Basic ${process.env.ELASTICSEARCH_AUTH}`,
      "Content-Type": "application/json",
    },
    data: data,
  };

  try {
    const response = await axios(config);
    return response.data.hits.hits;
  } catch (e) {
    console.log(e.message);
    return [];
  }
};
