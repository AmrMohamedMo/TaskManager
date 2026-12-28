export const validate = (schema) => (req, _res, next) => {
  // if validation is ok return req.body or return empty object
  req.body = schema.parse(req.body ?? {});
  next();
};
