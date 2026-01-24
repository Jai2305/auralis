// Vapi.ai Integration Client
// This service handles all interactions with the Vapi API

const VAPI_API_KEY = process.env.VAPI_API_KEY || '';
const VAPI_BASE_URL = 'https://api.vapi.ai';

/**
 * Make HTTP request to Vapi API
 * @param {string} method - HTTP method (GET, POST, etc)
 * @param {string} endpoint - API endpoint path
 * @param {object} data - Request body data
 * @returns {Promise<object>} Response from Vapi
 */
async function vapiRequest(method, endpoint, data = null) {
  if (!VAPI_API_KEY) {
    throw new Error('VAPI_API_KEY not configured. Please add your Vapi API key to .env');
  }

  const url = `${VAPI_BASE_URL}${endpoint}`;
  
  const options = {
    method,
    headers: {
      'Authorization': `Bearer ${VAPI_API_KEY}`,
      'Content-Type': 'application/json',
    },
  };

  if (data) {
    options.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(url, options);
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(`Vapi API Error: ${error.message || response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error('Vapi API request failed:', error.message);
    throw error;
  }
}

/**
 * Create an AI agent in Vapi
 * @param {object} agentConfig - Agent configuration
 * @returns {Promise<object>} Created agent data from Vapi
 */
async function createAgent(agentConfig) {
  const payload = {
    name: agentConfig.name,
    voice: {
      provider: 'openai',
      voiceId: agentConfig.voice || 'nova', // Map to OpenAI voice
    },
    model: {
      provider: 'openai',
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: agentConfig.prompt || 'You are a helpful assistant.',
        },
      ],
    },
    transcriber: {
      provider: 'openai',
      model: 'whisper-1',
    },
  };

  return await vapiRequest('POST', '/assistant', payload);
}

/**
 * Get agent details from Vapi
 * @param {string} vapiAgentId - Vapi agent ID
 * @returns {Promise<object>} Agent details
 */
async function getAgent(vapiAgentId) {
  return await vapiRequest('GET', `/assistant/${vapiAgentId}`);
}

/**
 * Update an agent in Vapi
 * @param {string} vapiAgentId - Vapi agent ID
 * @param {object} updates - Fields to update
 * @returns {Promise<object>} Updated agent data
 */
async function updateAgent(vapiAgentId, updates) {
  return await vapiRequest('PATCH', `/assistant/${vapiAgentId}`, updates);
}

/**
 * Delete an agent from Vapi
 * @param {string} vapiAgentId - Vapi agent ID
 * @returns {Promise<object>} Deletion confirmation
 */
async function deleteAgent(vapiAgentId) {
  return await vapiRequest('DELETE', `/assistant/${vapiAgentId}`);
}

/**
 * Create a phone call via Vapi
 * @param {object} callConfig - Call configuration
 * @returns {Promise<object>} Call details
 */
async function createCall(callConfig) {
  const payload = {
    assistantId: callConfig.vapiAgentId,
    customerNumber: callConfig.phoneNumber,
    customerName: callConfig.customerName,
    assistantOverrides: callConfig.overrides || {},
  };

  return await vapiRequest('POST', '/call', payload);
}

/**
 * Get call details from Vapi
 * @param {string} callId - Vapi call ID
 * @returns {Promise<object>} Call details
 */
async function getCall(callId) {
  return await vapiRequest('GET', `/call/${callId}`);
}

/**
 * List all calls for an agent
 * @param {string} vapiAgentId - Vapi agent ID
 * @returns {Promise<object>} List of calls
 */
async function listCalls(vapiAgentId) {
  return await vapiRequest('GET', `/call?assistantId=${vapiAgentId}`);
}

/**
 * Get usage data from Vapi (for billing)
 * @returns {Promise<object>} Usage statistics
 */
async function getUsage() {
  return await vapiRequest('GET', '/usage');
}

/**
 * Map frontend voice names to Vapi voice IDs
 * @param {string} frontendVoice - Frontend voice name
 * @returns {string} Vapi voice ID
 */
function mapVoiceId(frontendVoice) {
  const voiceMap = {
    'alloy': 'alloy',
    'echo': 'echo',
    'fable': 'fable',
    'onyx': 'onyx',
    'nova': 'nova',
    'shimmer': 'shimmer',
  };

  return voiceMap[frontendVoice] || 'nova';
}

/**
 * Test Vapi connection
 * @returns {Promise<boolean>} True if connection successful
 */
async function testConnection() {
  try {
    if (!VAPI_API_KEY) {
      console.warn('VAPI_API_KEY not set');
      return false;
    }

    await vapiRequest('GET', '/usage');
    return true;
  } catch (error) {
    console.error('Vapi connection test failed:', error.message);
    return false;
  }
}

module.exports = {
  createAgent,
  getAgent,
  updateAgent,
  deleteAgent,
  createCall,
  getCall,
  listCalls,
  getUsage,
  mapVoiceId,
  testConnection,
};
