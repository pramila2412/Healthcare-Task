/**
 * Polyfills required by react-router-dom v7 in jsdom test environment.
 * TextEncoder/TextDecoder are not available in older jsdom versions.
 */
const { TextEncoder, TextDecoder } = require('util');

if (typeof global.TextEncoder === 'undefined') {
  global.TextEncoder = TextEncoder;
}

if (typeof global.TextDecoder === 'undefined') {
  global.TextDecoder = TextDecoder;
}
