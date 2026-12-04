import jwt from "jsonwebtoken";

export const authMiddleware = (req, res, next) => {
    const secret = process.env.JWT_SECRET;
    if (!secret || secret.length < 32) {
        console.error("JWT_SECRET ausente o demasiado corto");
        return res.status(500).json({ message: "Autenticacion no disponible" });
    }

    const authHeader = req.headers.authorization;

    if (!authHeader) {
        return res.status(401).json({
            message: "Token requerido"
        });
    }

    const partes = authHeader.split(" ");

    if (partes.length !== 2 || partes[0] !== "Bearer") {
        return res.status(401).json({
            message: "Formato de token inválido"
        });
    }

    const token = partes[1];

    if (!token || token.length > 4096) {
        return res.status(401).json({
            message: "Token invalido"
        });
    }

    try {

        const decoded = jwt.verify(token, secret, {
            algorithms: ["HS256"]
        });

        if (!decoded || typeof decoded !== "object" || !decoded.id || !decoded.rol) {
            return res.status(401).json({ message: "Token invalido" });
        }

        req.user = decoded;

        next();

    } catch (error) {

        return res.status(401).json({
            message: "Token inválido o expirado"
        });

    }
}

export const verifyAdmin = (req, res, next) => {

    if (!req.user) {
        return res.status(401).json({
            message: 'Usuario no autenticado'
        })
    }

    if (req.user.rol !== 'admin') {
        return res.status(403).json({
            message: 'Acceso denegado. Solo administradores'
        })
    }

    next()
}