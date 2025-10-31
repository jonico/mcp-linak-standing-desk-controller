/**
 * Function to move the standing desk to a favorite position.
 *
 * @param {Object} args - Arguments for the desk movement.
 * @param {string} args.value - The favorite position to move to (e.g., 'sit', 'stand').
 * @returns {Promise<Object>} - The result of the desk movement operation.
 */
const executeFunction = async ({ value }) => {
  const serverBaseUrl = 'http://127.0.0.1:9123'; // base URL for the local server
  const requestBody = {
    key: 'move_to',
    value
  };

  try {
    // Perform the fetch request
    const response = await fetch(`${serverBaseUrl}/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(requestBody)
    });

    // Check if the response was successful
    if (!response.ok) {
      let errorData;
      try {
        errorData = await response.json();
      } catch {
        errorData = { error: await response.text() };
      }
      throw new Error(JSON.stringify(errorData));
    }

    // Parse and return the response data
    const responseText = await response.text();
    try {
      // Try to parse as JSON first
      const data = JSON.parse(responseText);
      return data;
    } catch {
      // If JSON parsing fails, treat as plain text response
      // Plain text responses like "OK" are considered successful
      return { 
        success: true, 
        message: responseText.trim(),
        raw_response: responseText 
      };
    }
  } catch (error) {
    console.error('Error moving the desk:', error);
    return {
      error: `An error occurred while moving the desk: ${error instanceof Error ? error.message : JSON.stringify(error)}`
    };
  }
};

/**
 * Tool configuration for moving the standing desk to a favorite position.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'move_to_favourite',
      description: 'Moves the standing desk to a favorite position.',
      parameters: {
        type: 'object',
        properties: {
          value: {
            type: 'string',
            description: 'The favorite position to move to (e.g., "sit", "stand").'
          }
        },
        required: ['value']
      }
    }
  }
};

export { apiTool };