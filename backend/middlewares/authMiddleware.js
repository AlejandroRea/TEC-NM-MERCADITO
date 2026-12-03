const jwt = require('jsonwebtoken');

function authenticateAdmin(req, res, next) {
  const authHeader = req.headers['authorization'];
  if (!authHeader) {
    return res.status(401).json({
      success: false,
      message: 'Acceso denegado: Cabecera Authorization no proporcionada.'
    });
  }

  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : authHeader;
  const secret = process.env.JWT_SECRET || 'tecnm_super_secret_jwt_token_key_2026_secure';

  jwt.verify(token, secret, (err, decoded) => {
    if (err) {
      return res.status(403).json({
        success: false,
        message: 'Token de administrador inválido o expirado.'
      });
    }
    req.admin = decoded;
    next();
  });
}

module.exports = {
  authenticateAdmin
};
