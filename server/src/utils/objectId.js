// Strict 24-hex check. mongoose.isValidObjectId also accepts any 12-character string.
export const isObjectId = (value) => typeof value === 'string' && /^[a-f\d]{24}$/i.test(value);
