import { OpenRouter } from "@openrouter/sdk";
import fs from "fs";
import path from "path";
import { ENV } from "../config/env";
import { prisma } from "../prisma/client";

const openRouter = new OpenRouter({
  apiKey: ENV.OPENROUTER_KEY!,
});

export const extractImage = async (fileUrl: string) => {
  try {
    const ext = path.extname(fileUrl).toLowerCase();
    const fileBase64 = fs.readFileSync(fileUrl).toString("base64");
    
    const isPdf = ext === ".pdf";
    const isImage = [".jpg", ".jpeg", ".png", ".webp"].includes(ext);

    let fileContent;

    if (isPdf) {
      fileContent = {
        type: "file",
        file: {
          filename: path.basename(fileUrl),
          fileData: `data:application/pdf;base64,${fileBase64}`,
        },
      };
    } else if (isImage) {
      fileContent = {
        // type: "input_image",
        // image_url: `data:image/${ext.replace(".", "")};base64,${fileBase64}`,
        type: "image_url",
        image_url: `data:image/${ext.replace(".", "")};base64,${fileBase64}`,
      };
    } else {
      throw new Error("Unsupported file type");
    }

    const fileTypeText = isPdf ? "PDF" : "image";
    // Prompt
    const promptContent = {
      type: "text",
      text: `Extract all relevant text and data from this ${fileTypeText} and return JSON only.`,
    };

    // Send to Grok
    const completion = await openRouter.chat.send({
      model: "x-ai/grok-4.1-fast:free",
      messages: [
        {
          role: "user",
          content: [promptContent, fileContent],
        },
      ],
      extra_parameters: { max_output_tokens: 800 },
      stream: false,
    });

    const output = completion.choices[0].message.content;
    console.log("OpenRouter OUTPUT:", output);

    // JSON parsing
    let parsed: any;
    try {
      parsed = JSON.parse(output);
    } catch {
      const match = output?.match(/\{[\s\S]*\}/);
      parsed = match ? JSON.parse(match[0]) : { raw: output };
    }

    if (parsed.error) {
      console.error("OpenRouter returned an error:", parsed.error);
      return null;
    }

    // Save to DB
    const savedExpense = await prisma.subExpense.create({
      data: parsed,
    });

    return savedExpense;
  } catch (error) {
    console.error("extractImage ERROR:", error);
    return null;
  }
};
