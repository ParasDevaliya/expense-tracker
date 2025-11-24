import OpenAI from "openai";
import fs from "fs";
import { ENV } from "../config/env";
import path from "path";

const client = new OpenAI({
  apiKey: ENV.OPENAI_API_KEY,
  baseURL: ENV.OPENAI_BASE_URL,
  timeout: 60000,
});

export const extractImage = async (fileUrl: string) => {
  console.log(fileUrl, "extract function");

  const ext = path.extname(fileUrl).toLowerCase();

  /* ----- PDF ----- */
  if (ext === ".pdf") {
    console.log("pdf");
  } else {
    console.log("image");
  }

  const imageBase64 = fs.readFileSync(fileUrl).toString("base64");

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-5-mini",
      messages: [
        {
          role: "user",
          content: [
            {
              type: "text",
              text: `Extract structured bill data from this image and return **only valid JSON** like this:
                        {
                          "vendor": string,
                          "date": string,
                          "total": number,
                          "currency": string,
                          "tax" : number,
                          "items": [{ "name": string, "qty": number, "price": number }]
                        }`,
            },
            {
              type: "image_url",
              image_url: {
                url: `data:image/jpeg;base64,${imageBase64}`,
              },
            },
          ],
        },
      ],
      max_tokens: 1000,
    });
    const output = completion.choices[0].message.content;
    console.log(output, "output");

    let parsed;
    try {
      parsed = JSON.parse(output);
      console.log(parsed, "parsed");
    } catch {
      const match = output?.match(/\{[\s\S]*\}/);
      parsed = match ? JSON.parse(match[0]) : { raw: output };
    }

    return { parsed };
  } catch (error) {
    console.error("OpenAI API Error:", error);
  }
};
