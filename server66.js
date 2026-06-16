require("dotenv").config();

const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");

const app = express();

app.use(cors());
app.use(express.json());

const openai = new OpenAI({
    apiKey: process.env.OPENAI_API_KEY
});

app.post("/chat", async (req, res) => {
    try {

        const { message } = req.body;

        const completion =
            await openai.chat.completions.create({
                model: "gpt-4o-mini",
                messages: [
                    {
                        role: "user",
                        content: message
                    }
                ]
            });

        res.json({
            success: true,
            reply:
            completion.choices[0].message.content
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            error: error.message
        });

    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});