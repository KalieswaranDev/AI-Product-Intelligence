import { NextResponse } from "next/server";
import { model } from "../../lib/gemini";

export async function POST(req: Request) {
  try {
    const { text } = await req.json();

    const prompt = `
Analyze this product:

${text}

Return ONLY valid JSON in this exact format:

{
  "summary": "string",
  "pros": ["string"],
  "cons": ["string"],
  "seoScore": 85,
  "audience": "string",
  "marketing": "string"
}

Return JSON only.
`;

    const result = await model.generateContent(prompt);

    const responseText = result.response.text();

    const cleaned = responseText
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const parsedData = JSON.parse(cleaned);

    return NextResponse.json(parsedData);
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        summary: "Failed to generate analysis",
        pros: [],
        cons: [],
        seoScore: 0,
        audience: "",
        marketing: "",
      },
      { status: 500 }
    );
  }
}