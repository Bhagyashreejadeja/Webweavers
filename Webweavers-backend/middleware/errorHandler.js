export const errorHandler = (err, req, res, next) => {
  console.error(err.stack);

  if (err.message === 'Unauthorized') {
    return res.status(401).json({ error: 'Unauthorized' });
  }

  if (err.message === 'Forbidden') {
    return res.status(403).json({ error: 'Forbidden' });
  }

  res.status(500).json({ error: 'Internal server error' });
};
