/**
 * Cloudflare Worker - AI Career Coach Backend
 * Handles chat requests, integrates with Workers AI, and manages conversation state
 */

export default {
  async fetch(request, env, ctx) {
    // Handle CORS preflight
    if (request.method === 'OPTIONS') {
      return new Response(null, {
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
          'Access-Control-Allow-Headers': 'Content-Type',
        },
      });
    }

    // Route handling
    const url = new URL(request.url);
    
    if (url.pathname === '/chat' && request.method === 'POST') {
      return handleChat(request, env);
    }

    if (url.pathname === '/health' && request.method === 'GET') {
      return new Response(JSON.stringify({ status: 'healthy', timestamp: Date.now() }), {
        headers: { 
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*'
        },
      });
    }

    return new Response('Not Found', { status: 404 });
  },
};

/**
 * Handle chat requests
 */
async function handleChat(request, env) {
  try {
    const { message, sessionId } = await request.json();

    // Validate input
    if (!message || typeof message !== 'string') {
      return jsonResponse({ error: 'Message is required' }, 400);
    }

    if (!sessionId || typeof sessionId !== 'string') {
      return jsonResponse({ error: 'Session ID is required' }, 400);
    }

    // Retrieve conversation history from KV
    const historyKey = `session:${sessionId}`;
    let conversationHistory = [];
    
    try {
      const storedHistory = await env.CHAT_HISTORY.get(historyKey);
      if (storedHistory) {
        conversationHistory = JSON.parse(storedHistory);
      }
    } catch (error) {
      console.error('Error retrieving history:', error);
      // Continue with empty history
    }

    // Add user message to history
    conversationHistory.push({
      role: 'user',
      content: message,
    });

    // Keep only last 10 messages to manage context window
    const recentHistory = conversationHistory.slice(-10);

    // Prepare messages for AI
    const messages = [
      {
        role: 'system',
        content: `You are an expert career coach and advisor specializing in helping professionals advance their careers, particularly in the technology sector. You provide practical, actionable advice on:

- Job searching strategies and tactics
- Interview preparation (technical, behavioral, and system design)
- Resume and cover letter writing
- Salary negotiation techniques
- Career development and growth paths
- Professional networking
- Work-life balance and burnout prevention
- Transitioning between roles or industries

Your approach is:
- Encouraging and supportive while being realistic
- Specific and actionable (provide concrete steps, not vague advice)
- Tailored to the individual's situation
- Based on current industry best practices
- Empathetic to career challenges and anxieties

When answering, be conversational but professional. Ask clarifying questions when needed to give better advice.`,
      },
      ...recentHistory,
    ];

    // Call Workers AI
    let aiResponse;
    try {
      const response = await env.AI.run('@cf/meta/llama-3.3-70b-instruct-fp8-fast', {
        messages: messages,
        stream: false,
        max_tokens: 1024,
      });

      aiResponse = response.response || 'I apologize, but I encountered an issue generating a response. Please try again.';
    } catch (error) {
      console.error('AI Error:', error);
      return jsonResponse({ 
        error: 'AI service temporarily unavailable',
        details: error.message 
      }, 500);
    }

    // Add AI response to history
    conversationHistory.push({
      role: 'assistant',
      content: aiResponse,
    });

    // Save updated history to KV (with 24-hour expiration)
    try {
      await env.CHAT_HISTORY.put(
        historyKey,
        JSON.stringify(conversationHistory),
        { expirationTtl: 86400 } // 24 hours
      );
    } catch (error) {
      console.error('Error saving history:', error);
      // Continue even if save fails
    }

    return jsonResponse({
      response: aiResponse,
      sessionId: sessionId,
      messageCount: conversationHistory.length,
    });

  } catch (error) {
    console.error('Chat Error:', error);
    return jsonResponse({ 
      error: 'Internal server error',
      details: error.message 
    }, 500);
  }
}

/**
 * Helper function to create JSON responses with CORS
 */
function jsonResponse(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status: status,
    headers: {
      'Content-Type': 'application/json',
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'POST, GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    },
  });
}