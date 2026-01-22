# PROMPTS.md - AI Assistance Documentation

This document tracks all AI prompts used during the development of this project, as required by the assignment guidelines.

## Project Setup & Architecture

### Initial Prompt
```
I need to build an AI-powered application on Cloudflare for a job assignment. 
Requirements:
- LLM (using Llama 3.3 on Workers AI)
- Workflow/coordination (using Workflows, Workers or Durable Objects)
- User input via chat
- Memory or state
- Must be prefixed with cf_ai_

Help me design the architecture and create all necessary files.
```

**AI Response Summary**: Suggested building a career coach chatbot with:
- Cloudflare Workers for API
- Workers AI with Llama 3.3
- Cloudflare KV for conversation memory
- Cloudflare Pages for frontend
- Clean separation of concerns

## Code Generation

### Worker Code (Backend)

**Prompt:**
```
Create a Cloudflare Worker that:
1. Handles POST requests to /chat endpoint
2. Integrates with Workers AI using Llama 3.3
3. Stores conversation history in KV
4. Maintains context across messages
5. Has proper error handling and CORS
6. Uses streaming responses if possible
```

**AI Modifications**: 
- Added system prompt for career coaching context
- Implemented message history limiting (last 10 messages)
- Added session management
- Included CORS headers for cross-origin requests

### Frontend Code

**Prompt:**
```
Create a modern chat interface that:
1. Has a clean, professional design
2. Connects to the Worker API
3. Generates and maintains session IDs
4. Displays message history
5. Shows loading states
6. Works on mobile and desktop
7. Uses vanilla JavaScript (no build step needed)
```

**AI Enhancements**:
- Added auto-scroll to latest messages
- Included typing indicators
- Made responsive for mobile
- Added session persistence in localStorage
- Included error handling for network issues

### Configuration Files

**Prompt:**
```
Create wrangler.toml configuration for:
- Cloudflare Worker with Workers AI binding
- KV namespace binding for chat history
- Proper compatibility settings
- Production-ready configuration
```

**Prompt:**
```
Create package.json with:
- Wrangler as dependency
- Proper project metadata
- Deployment scripts
```

## Documentation

### README.md

**Prompt:**
```
Create comprehensive README.md that includes:
- Project overview and features
- Architecture explanation
- Step-by-step setup instructions
- Local development guide
- Deployment instructions
- Troubleshooting section
- Usage examples
- Make it professional and thorough for a job application
```

**AI Approach**: Created detailed documentation covering all aspects from installation to deployment, with emphasis on clarity for reviewers.

## Debugging & Refinement

### Error Handling

**Prompt:**
```
Add robust error handling for:
- KV storage failures
- AI model errors
- Network timeouts
- Invalid input
- CORS issues
```

### Performance Optimization

**Prompt:**
```
Optimize the application for:
- Faster response times
- Reduced token usage
- Efficient KV operations
- Better user experience during AI thinking
```

**AI Suggestions**:
- Limit conversation history to 10 messages
- Use streaming responses
- Add loading indicators
- Implement client-side caching

## System Prompts for AI Career Coach

### Main System Prompt

**Prompt to AI:**
```
Create a system prompt for the career coach that:
- Positions it as an expert career advisor
- Focuses on practical, actionable advice
- Maintains professional but friendly tone
- Specializes in tech careers
- Provides encouragement and support
```

**Generated System Prompt** (used in worker):
```
You are an expert career coach specializing in helping professionals advance 
their careers. You provide practical advice on job searching, interview 
preparation, resume writing, salary negotiation, and career development. 
Be encouraging, specific, and actionable in your responses.
```

## Testing Prompts

### Sample User Queries Tested
1. "How do I prepare for a technical interview?"
2. "What should I include in my resume for a software engineering role?"
3. "Tips for negotiating salary as a new grad?"
4. "How do I answer 'tell me about yourself' in an interview?"
5. "Should I apply to jobs even if I don't meet all requirements?"

## Deployment Assistance

**Prompt:**
```
Provide step-by-step deployment commands for:
1. Creating KV namespace
2. Deploying Worker
3. Deploying Pages
4. Verifying everything works
Include troubleshooting for common issues
```

## Code Review & Improvements

**Prompt:**
```
Review the code for:
- Security best practices
- Cloudflare-specific optimizations
- Error handling completeness
- Code organization and clarity
- Production readiness
```

**AI Improvements Made**:
- Added input validation
- Improved error messages
- Added rate limiting suggestions
- Enhanced CORS configuration
- Optimized KV key structure

## Documentation Polish

**Prompt:**
```
Review and enhance documentation to:
- Ensure all steps are clear for someone unfamiliar with Cloudflare
- Add troubleshooting for common issues
- Include performance metrics
- Add future enhancement ideas
- Make it stand out for a job application
```

## Summary

All code in this project was developed with AI assistance (Claude) following the assignment's encouragement of AI-assisted coding. The prompts above demonstrate:

1. **Systematic approach**: Breaking down the project into logical components
2. **Iterative refinement**: Starting with basic functionality and adding enhancements
3. **Best practices**: Asking for error handling, optimization, and security
4. **Documentation focus**: Ensuring code is well-documented and maintainable
5. **Production readiness**: Not just making it work, but making it professional

The AI assistance allowed for rapid development while maintaining code quality and following Cloudflare best practices. All generated code was reviewed and tested before inclusion in the final project.