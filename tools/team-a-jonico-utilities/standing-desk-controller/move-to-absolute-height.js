/**
 * Function to move the standing desk to an absolute height.
 *
 * @param {Object} args - Arguments for the desk movement.
 * @param {number} args.value - The desired height in millimeters to move the desk to.
 * @returns {Promise<Object>} - The result of the desk movement operation.
 */
const executeFunction = async ({ value }) => {
  const serverBaseUrl = 'http://127.0.0.1:9123'; // Local server URL
  const requestBody = {
    key: 'move_to',
    value: value
  };
  
  const headers = {
    'Content-Type': 'application/json'
  };

  try {
    // Perform the fetch request
    const response = await fetch(`${serverBaseUrl}/`, {
      method: 'POST',
      headers,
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
 * Tool configuration for moving the standing desk to an absolute height.
 * @type {Object}
 */
const apiTool = {
  function: executeFunction,
  definition: {
    type: 'function',
    function: {
      name: 'move_to_absolute_height',
      description: 'Moves the desk to an absolute height in millimeters.',
      parameters: {
        type: 'object',
        properties: {
          value: {
            type: 'integer',
            description: 'The desired height in millimeters to move the desk to.'
          }
        },
        required: ['value']
      }
    }
  }
};

export { apiTool };