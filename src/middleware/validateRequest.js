export const validateRequest = (schema) => {
  return (req, res, next) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      const formatted = result.error.format();

      const errors = Object.entries(formatted)
        .filter(([key]) => key !== "_errors")
        .map(([key, value]) => ({
          key,
          message: value._errors.join(", "),
        }))
        .filter((error) => error.message);

      return res.status(400).json({ errors });
    }

    req.body = result.data;
    next();
  };
};