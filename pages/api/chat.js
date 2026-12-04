import OpenAI from "openai";

require('dotenv').config()

const openai = new OpenAI({
  apiKey: process.env.OPENAI_APIKEY,
});

export default async function(req, res) {
  const completion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    // messages: [{role: "user", content: "Hello world"}],
    messages: [{ "role": "system", "content": "You are a helpful assistant." }].concat(req.body.messages)
  });
  res.status(200).json({ result: completion.choices[0].message })
}
