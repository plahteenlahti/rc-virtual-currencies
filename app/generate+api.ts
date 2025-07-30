
import OpenAI from "openai";

interface VirtualCurrencyBalance {
  balance: number;
  currency_code: string;
  object: string;
}

interface RevenueCatResponse {
  items: VirtualCurrencyBalance[];
  next_page: string | null;
  object: string;
  url: string;
}

interface StoryRequest {
  customerId: string;
  currencyCode?: string;
}

export async function POST(request: Request) {
  try {
    const body: StoryRequest = await request.json();
    const { customerId, currencyCode = 'COINS' } = body;

    if (!customerId) {
      return Response.json(
        { error: 'Customer ID is required' },
        { status: 400 }
      );
    }

    // Check if user has at least 1 virtual currency
    const hasBalance = await checkVirtualCurrencyBalance(customerId, currencyCode);
    
    if (!hasBalance) {
      return Response.json(
        { error: `Insufficient ${currencyCode} balance. Required: 1` },
        { status: 402 }
      );
    }

    // Generate bedtime story using OpenAI
    const story = await generateBedtimeStory();

    // Deduct 1 virtual currency for the request§
    await spendVirtualCurrency(customerId, currencyCode, 1);


    const remainingBalance = await checkVirtualCurrencyBalance(customerId, currencyCode);
    return Response.json({
      story: story,
      remainingBalance: remainingBalance
    });


  } catch (error) {
    console.error('Error generating bedtime story:', error);
    return Response.json(
      { error: 'Failed to generate bedtime story'}
    );
  }
}

async function checkVirtualCurrencyBalance(
  customerId: string, 
  currencyCode: string, 
): Promise<number> {
  try {
    const projectId = process.env.RC_PROJECT_ID;
    const apiKey = process.env.RC_API_SECRET_KEY;

    if (!projectId || !apiKey) {
      throw new Error('RevenueCat configuration missing');
    }

    console.log('apiKey', apiKey)

    // Encode customerId for URL safety
    const encodedCustomerId = encodeURIComponent(customerId);

    const response = await fetch(
      `https://api.revenuecat.com/v2/projects/${projectId}/customers/${encodedCustomerId}/virtual_currencies`,
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        }
      }
    );

    if (!response.ok) {
      throw new Error(`RevenueCat API error: ${response.statusText}`);
    }

    const data: RevenueCatResponse = await response.json();

    // find and return balance of the currency
    return data.items.find(
        item => item.currency_code === currencyCode
      )?.balance ?? 0;

  } catch (error) {
    console.error('Error checking virtual currency balance:', error);
    throw error;
  }
}

async function spendVirtualCurrency(
  customerId: string, 
  currencyCode: string, 
  amount: number
): Promise<void> {
  try {
    const projectId = process.env.RC_PROJECT_ID;
    const apiKey = process.env.RC_API_SECRET_KEY;

    if (!projectId || !apiKey) {
      throw new Error('RevenueCat configuration missing');
    }

    // Encode customerId for URL safety
    const encodedCustomerId = encodeURIComponent(customerId);

    const response = await fetch(
      `https://api.revenuecat.com/v2/projects/${projectId}/customers/${encodedCustomerId}/virtual_currencies/transactions`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          adjustments: {
            [currencyCode]: -amount
          }
        })
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to spend virtual currency: ${response.status}`);
    }

  } catch (error) {
    console.error('Error spending virtual currency:', error);
    throw error;
  }
}

async function generateBedtimeStory(): Promise<string> {
  try {
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      throw new Error('OpenAI API key missing');
    }

    const client = new OpenAI({
      apiKey: apiKey,
    });

    const response = await client.chat.completions.create({
      model: "gpt-4.1-nano",
      messages: [
        {
          role: "system",
          content: "You are a wonderful storyteller who creates gentle, soothing bedtime stories about cats. Keep stories warm, comforting, and perfect for children to fall asleep to."
        },
        {
          role: "user",
          content: "Write a short, sweet bedtime story about a cat. Make it gentle and soothing, perfect for helping children fall asleep."
        }
      ],
      max_tokens: 500,
      temperature: 0.7
    });

    return response.choices[0]?.message?.content || 'Unable to generate story';

  } catch (error) {
    console.error('Error generating story with OpenAI:', error);
    throw error;
  }
}

// Keep the GET method for testing
export function GET(request: Request) {
  return Response.json({ 
    message: 'Bedtime Story Generator API',
    usage: 'POST with { customerId, currencyCode? } - Each request costs 1 virtual currency'
  });
}
  