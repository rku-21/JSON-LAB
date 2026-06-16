const buildParseErrorInfo = (input, error) => {
  const message = error && error.message ? error.message : 'Invalid JSON';
  const positionMatch = message.match(/position\s+(\d+)/i);
  const position = positionMatch ? Number(positionMatch[1]) : null;

  let line = null;
  let column = null;

  if (position !== null && Number.isInteger(position)) {
    const beforeError = input.slice(0, position);
    const lines = beforeError.split('\n');
    line = lines.length;
    column = lines[lines.length - 1].length + 1;
  }

  return {
    message,
    position,
    line,
    column,
  };
};

const parseJsonInput = (rawInput) => {
  if (typeof rawInput !== 'string') {
    throw new Error('JSON input must be provided as a string');
  }

  const trimmed = rawInput.trim();
  if (!trimmed) {
    throw new Error('JSON input cannot be empty');
  }

  return JSON.parse(trimmed);
};

const getUtf8ByteLength = (value) => {
  return new TextEncoder().encode(String(value)).length;
};

const describeJsonValue = (value) => {
  if (Array.isArray(value)) {
    return 'array';
  }

  return typeof value;
};

const validateJsonInput = (rawInput) => {
  const parsed = parseJsonInput(rawInput);

  return {
    valid: true,
    parsed,
    type: describeJsonValue(parsed),
  };
};

const formatJsonInput = (rawInput) => {
  const parsed = parseJsonInput(rawInput);
  const formattedJson = JSON.stringify(parsed, null, 2);
  const minifiedJson = JSON.stringify(parsed);

  return {
    parsed,
    type: describeJsonValue(parsed),
    formattedJson,
    minifiedJson,
    originalSize: getUtf8ByteLength(rawInput),
    formattedSize: getUtf8ByteLength(formattedJson),
    minifiedSize: getUtf8ByteLength(minifiedJson),
  };
};

const minifyJsonInput = (rawInput) => {
  const parsed = parseJsonInput(rawInput);
  const minifiedJson = JSON.stringify(parsed);

  return {
    parsed,
    type: describeJsonValue(parsed),
    minifiedJson,
    minifiedSize: getUtf8ByteLength(minifiedJson),
  };
};

export {
  buildParseErrorInfo,
  describeJsonValue,
  formatJsonInput,
  minifyJsonInput,
  parseJsonInput,
  validateJsonInput,
};