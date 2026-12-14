import axios from 'axios';

// Language mapping for Piston API
const PISTON_LANG_MAP = {
  javascript: { language: 'javascript', version: '18.15.0' },
  python: { language: 'python', version: '3.10.0' },
  java: { language: 'java', version: '15.0.2' },
  cpp: { language: 'c++', version: '10.2.0' },
  c: { language: 'c', version: '10.2.0' },
  csharp: { language: 'csharp', version: '6.12.0' },
  go: { language: 'go', version: '1.16.2' },
  rust: { language: 'rust', version: '1.68.2' },
  sql: { language: 'sql', version: '*' },
};

// Try executing code via Piston API
const tryPiston = async (code, language) => {
  const langConfig = PISTON_LANG_MAP[language];
  if (!langConfig) return null;

  try {
    const response = await axios.post(
      'https://emkc.org/api/v2/piston/execute',
      {
        language: langConfig.language,
        version: langConfig.version,
        files: [{ content: code }],
      },
      { timeout: 15000 }
    );

    if (response.data?.run) {
      const run = response.data.run;
      const output = (run.stdout || '') + (run.stderr ? `\nSTDERR:\n${run.stderr}` : '');
      return {
        success: true,
        output: output.trim() || 'Execution complete with no output.',
        engine: 'Piston',
      };
    }
    return null;
  } catch {
    return null;
  }
};

// Fallback: Use Groq AI to simulate code execution
const tryGroqSimulation = async (code, language) => {
  if (!process.env.GROQ_API_KEY) return null;

  try {
    const response = await axios.post(
      'https://api.groq.com/openai/v1/chat/completions',
      {
        model: 'llama-3.1-8b-instant',
        messages: [
          {
            role: 'system',
            content: `You are a ${language} code execution simulator. You will be given source code in ${language}. Your job is to simulate the execution of this code and return ONLY the exact output that the program would produce (stdout). Do not include any explanation, commentary, or formatting — just the raw output. If the code has an error, return: "Error: <error message>". If the code produces no output, return: "Execution complete with no output."`,
          },
          {
            role: 'user',
            content: code,
          },
        ],
        temperature: 0,
        max_tokens: 1024,
      },
      {
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        },
        timeout: 15000,
      }
    );

    const output = response.data.choices[0].message.content;
    return {
      success: true,
      output: output.trim() || 'Execution complete with no output.',
      engine: 'AI Simulation',
    };
  } catch {
    return null;
  }
};

// @desc    Run code snippet
// @route   POST /api/run
// @access  Public
export const runCode = async (req, res) => {
  const { code, language } = req.body;

  if (!code) {
    return res.status(400).json({ error: 'Code is required' });
  }

  if (!language) {
    return res.status(400).json({ error: 'Language is required' });
  }

  // Strategy 1: Try Piston API
  const pistonResult = await tryPiston(code, language);
  if (pistonResult) {
    return res.json(pistonResult);
  }

  // Strategy 2: Fallback to Groq AI simulation
  const groqResult = await tryGroqSimulation(code, language);
  if (groqResult) {
    return res.json(groqResult);
  }

  // All strategies failed
  return res.status(503).json({
    error: 'Code execution service is currently unavailable. Please try again later.',
  });
};
