import { NextRequest, NextResponse } from 'next/server';
let _clientPromise: Promise<any> | null = null;
async function getClient() {
  if (!_clientPromise) {
    _clientPromise = (async () => {
      const { default: OpenAI } = await import('openai');
      return new OpenAI({ apiKey: process.env.OPENAI_API_KEY, baseURL: 'https://api.deepseek.com/v1' });
    })();
  }
  return _clientPromise;
}
export async function POST(req: NextRequest) {
  try {
    const { amino_acid_sequence, organism, prediction_priority } = await req.json();
    const client = await getClient();
    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: `You are an expert computational biologist specializing in protein structure prediction. Given the following amino acid sequence, organism source, and prediction priority, provide a comprehensive protein structure analysis.

Amino Acid Sequence: ${amino_acid_sequence}
Organism Source: ${organism}
Prediction Priority: ${prediction_priority}

Please provide:
1. Predicted secondary structure elements (alpha-helices, beta-sheets, coiled regions)
2. Predicted tertiary structure characteristics
3. Confidence scores and uncertainty estimates
4. Potential functional domains identified
5. Structural comparisons to known protein families
6. Any notable features or regions of interest

Be specific and cite structural biology principles in your analysis.` }],
    });
    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}