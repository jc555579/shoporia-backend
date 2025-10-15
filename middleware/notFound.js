// if route is not available
const notFound = (req, res) => res.status(404).send('Route does not exist');

module.exports = notFound;