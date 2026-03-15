const axios = require("axios");

module.exports.deleteTailEndData = async (index, from, to) => {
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
    method: "post",
    url: `${process.env.ELASTICSEARCH_URL}/${index}/_delete_by_query`,
    headers: {
      Authorization: `Basic ${process.env.ELASTICSEARCH_AUTH}`,
      "Content-Type": "application/json",
    },
    data: data,
  };

  try {
    const response = await axios(config);
    console.log("deleted from", index, response.data.deleted);
    return response;
  } catch (e) {
    console.log("error on deletion",e.message);
    return [];
  }
};
