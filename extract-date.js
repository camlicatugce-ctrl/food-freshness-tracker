/**
 * Vercel Serverless Function: Extract Expiration Date from Food Package Image
 * 
 * This function safely calls Claude API with your secret API key.
 * Deploy this to Vercel, add your API key as an environment variable, and it's ready to use.
 */

export default async function handler(req, res) {
  // Only allow POST requests
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  // Get the image data from the request
  const { imageData } = req.body;

  if (!imageData) {
    return res.status(400).json({ error: 'No image data provided' });
  }

  // Get API key from environment variables (kept secret on Vercel)
  const apiKey = process.env.ANTHROPIC_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured' });
  }

  try {
    // Extract base64 from data URL if needed
    let base64Image = imageData;
    if (imageData.includes('base64,')) {
      base64Image = imageData.split('base64,')[1];
    }

    // Call Claude API with vision capabilities
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
        'content-type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 200,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image',
                source: {
                  type: 'base64',
                  media_type: 'image/jpeg',
                  data: base64Image,
                },
              },
              {
                type: 'text',
                text: `Look at this image of a food product package. Find and extract ONLY the expiration date, best-by date, use-by date, or sell-by date. 

Return ONLY the date in this exact format: "Month Day, Year" (example: "Dec 15, 2024")

If you cannot find any date, respond with: "DATE_NOT_FOUND"

Important:
- Only return the date, nothing else
- Use the format: "Month Day, Year"
- If multiple dates exist, use the expiration/best-by date (not sell-by)`,
              },
            ],
          },
        ],
      }),
    });

    const data = await response.json();

    // Check for API errors
    if (!response.ok) {
      console.error('Claude API error:', data);
      return res.status(500).json({
        error: 'Failed to process image',
        details: data.error?.message || 'Unknown error',
      });
    }

    // Extract the detected date from Claude's response
    const detectedDate = data.content[0]?.text?.trim() || 'DATE_NOT_FOUND';

    // Return the result
    return res.status(200).json({
      success: true,
      date: detectedDate,
      found: detectedDate !== 'DATE_NOT_FOUND',
    });
  } catch (error) {
    console.error('Error processing image:', error);
    return res.status(500).json({
      error: 'Failed to process image',
      details: error.message,
    });
  }
}
