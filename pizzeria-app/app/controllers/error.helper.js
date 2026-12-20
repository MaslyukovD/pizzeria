function sendError(res, err, fallback) {
  // Ошибки валидации, уникальности и внешних ключей - это ошибки запроса, а не сервера
  const clientErrors = [
    "SequelizeValidationError",
    "SequelizeUniqueConstraintError",
    "SequelizeForeignKeyConstraintError"
  ];
  // Класс 22 в PostgreSQL - некорректные данные, например текст вместо числа
  const badData = err.original && String(err.original.code).startsWith("22");
  const details = err.errors ? err.errors.map(e => e.message).join("; ") : err.message;
  res.status(clientErrors.includes(err.name) || badData ? 400 : 500).send({ message: details || fallback });
}

module.exports = sendError;
