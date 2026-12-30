import { AppError } from '../utils/AppError.js';
import { isObjectId } from '../utils/objectId.js';

export const validate = (schema) => (req, _res, next) => {
  // if validation is ok return req.body or return empty object
  req.body = schema.parse(req.body ?? {});
  next();
};

export const validateQuery = (schema) => (req, _res, next) => {
  req.validateQuery = schema.parse(req.query);
  next();
};

export function validateId(req, _res, next) {
  if (!isObjectId(req.params.id)) {
    throw new AppError(400, 'VALIDATION_ERROR', 'Invalid input', [
      { field: 'id', message: 'Invalid id' },
    ]);
  }
  next();
}
