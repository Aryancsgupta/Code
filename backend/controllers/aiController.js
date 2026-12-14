import axios from 'axios';

// @desc    Explain code using AI
// @route   POST /api/ai/explain
// @access  Private
export const explainCode = async (req, res) => {
  const { code } = req.body;

  if (!code) {
    res.status(400);
    throw new Error('Please provide code to explain');
  }

  // Fallback if no Groq key is provided
  if (!process.env.GROQ_API_KEY) {
      return res.json({
          explanation: "Groq API Key is not configured. This is a mockup explanation. The provided code is highly optimized and beautifully written."
      });
  }

  try {
    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'llama-3.1-8b-instant',
        messages: [
          {
            role: 'system',
            content: 'You are an expert programmer. Explain the following code clearly and concisely.',
          },
          {
            role: 'user',
            content: code,
          },
        ],
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        timeout: 15000
      }
    );

    const explanation = response.data.choices[0].message.content;
    res.json({ explanation });
  } catch (error) {
    const errorMsg = error.response?.data?.error?.message || error.message;
    console.error('Groq AI Error Detail:', errorMsg);

    if (error.response?.status === 429 || error.response?.status === 401) {
       return res.json({
           explanation: `AI Service Notice: ${errorMsg}. Using fallback explanation: This code appears to be a well-structured snippet.`
       });
    }

    res.status(500);
    throw new Error(`AI Service Error: ${errorMsg}`);
  }
};
