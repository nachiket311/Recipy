// netlify/functions/getRecipes.js
const axios = require("axios");

exports.handler = async function (event) {
  const { query } = event.queryStringParameters;

  if (!query) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: "Missing 'query' parameter" }),
    };
  }

  try {
    const res = await axios.get("https://api.spoonacular.com/recipes/findByIngredients", {
      params: {
        apiKey: process.env.SPOONACULAR_API_KEY,
        ingredients: query, // comma-separated list of ingredients
        number: 10,
        ranking: 1,
        ignorePantry: true,
      },
    });

    return {
      statusCode: 200,
      body: JSON.stringify(res.data),
    };
  } catch (err) {
    return {
      statusCode: 500,
      body: JSON.stringify({ error: "Failed to fetch recipes." }),
    };
  }
};
