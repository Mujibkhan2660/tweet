import Groq from "groq-sdk";

// Using Groq API for faster and more cost-effective AI inference
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY || "default_key"
});

export interface ContentAnalysis {
  isHarmful: boolean;
  classification: string | null;
  severity: string | null;
  confidence: number;
  reasoning: string;
}

export interface BotResponseData {
  response: string;
  type: string;
  resources: string[];
}

export async function analyzeContent(content: string): Promise<ContentAnalysis> {
  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `You are an AI content moderator specializing in detecting cyberbullying, hate speech, misinformation, and harassment in social media posts. 

Analyze the given content and respond with JSON in this exact format:
{
  "isHarmful": boolean,
  "classification": "hate_speech" | "cyberbullying" | "misinformation" | "harassment" | null,
  "severity": "low" | "medium" | "high" | null,
  "confidence": number (0-100),
  "reasoning": "brief explanation of your analysis"
}

Classifications:
- hate_speech: Content targeting people based on race, religion, gender, etc.
- cyberbullying: Personal attacks, threats, or intimidation
- misinformation: False or misleading information presented as fact
- harassment: Repeated unwanted contact or persistent negative behavior

Severity levels:
- low: Mild inappropriate content
- medium: Clear violation requiring intervention
- high: Severe content requiring immediate action`
        },
        {
          role: "user",
          content: content,
        },
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      isHarmful: result.isHarmful || false,
      classification: result.classification || null,
      severity: result.severity || null,
      confidence: Math.max(0, Math.min(100, result.confidence || 0)),
      reasoning: result.reasoning || "No analysis provided"
    };
  } catch (error) {
    console.error("Error analyzing content:", error);
    return {
      isHarmful: false,
      classification: null,
      severity: null,
      confidence: 0,
      reasoning: "Analysis failed"
    };
  }
}

export async function generateBotResponse(
  originalContent: string,
  classification: string,
  knowledgeBaseContent: string[]
): Promise<BotResponseData> {
  try {
    const response = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `You are SafeTweet, an AI bot that promotes positive online discourse. Generate helpful, educational responses to harmful content.

Guidelines:
- Be respectful and non-confrontational
- Provide educational value
- Include relevant resources when appropriate
- Focus on promoting understanding and positive behavior
- Keep responses concise but meaningful
- Never be preachy or condescending

Classification context: ${classification}

Available knowledge base content:
${knowledgeBaseContent.join('\n\n')}

Respond with JSON in this format:
{
  "response": "the actual response text to post",
  "type": "educational" | "supportive" | "fact_check",
  "resources": ["relevant resource links or references"]
}`
        },
        {
          role: "user",
          content: `Original harmful content: "${originalContent}"

Please generate an appropriate response.`,
        },
      ],
      response_format: { type: "json_object" },
    });

    const result = JSON.parse(response.choices[0].message.content || "{}");
    
    return {
      response: result.response || "Thank you for sharing. Here are some resources that might be helpful.",
      type: result.type || "educational",
      resources: result.resources || []
    };
  } catch (error) {
    console.error("Error generating bot response:", error);
    return {
      response: "Thank you for sharing. Here are some resources that might be helpful.",
      type: "educational",
      resources: []
    };
  }
}
