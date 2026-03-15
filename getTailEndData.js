const axios = require("axios");

module.exports.getTailEndData = async (index, from, to) => {
  var data = JSON.stringify({
    size:10000,
    query: {
      bool: {
        must: [],
        filter: [
          {
            match_all: {},
          },
          {
            range: {
              published_on: {
                gte: from,
                lte: to,
                format: "strict_date_optional_time",
              },
            },
          },
        ],
        should: [],
        must_not: [
          {
            match_phrase: {
              source: "opta",
            },
          },
        ],
      },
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
    console.log(response.data.hits.hits.length, "data got from ",index);
    return response.data.hits.hits;
  } catch (e) {
    console.log(e.message);
    return [];
  }
};
