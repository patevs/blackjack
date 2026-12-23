// src/input-validation-error.js

// InputInterruptedError class.
// A dedicated error to distinguish an intentional
// interruption from a genuine application failure.
export class InputInterruptedError extends Error {
  constructor(message = 'Input was interrupted.') {
    super(message);
    this.name = 'InputInterruptedError';
  }
}

// export default InputInterruptedError;
// export { InputInterruptedError };
