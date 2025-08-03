const axios = require("axios");

exports.handler = async function (event) {
  const { id } = event.queryStringParameters;

  if (!id) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Missing recipe ID" }),
    };
  }

  try {
    const response = await axios.get(
      `https://api.spoonacular.com/recipes/${id}/information`,
      {
        params: {
          includeNutrition: false,
          apiKey: process.env.SPOONACULAR_API_KEY,
        },
      }
    );

    return {
      statusCode: 200,
      body: JSON.stringify(response.data),
    };
  } catch (error) {
    console.error("Error fetching recipe details:", error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to fetch recipe details" }),
    };
  }
};
