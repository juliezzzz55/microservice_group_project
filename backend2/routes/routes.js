import express from "express";
import logger from "../../ressources/logger.js";
import {
  health,
  verifyToken,
  me,
  admin,
  requireRole,
  connecter,
  creerCompte,
  logout,
  rafraichirSession,
} from "../controller/authController.js";
import {
  getNombreReservationEnAttente,
  consommerReservation,
  getReservations,
  accepterReservation,
  refuserReservation,
} from "../controller/reservationController.js";

const router = express.Router();

// Middleware de logging pour toutes les routes
router.use((req, res, next) => {
  logger.info({ method: req.method, path: req.path }, 'Requête API');
  next();
});

router.get("/health", health);

router.post("/auth/register", creerCompte);
router.post("/auth/login", connecter);
router.post("/auth/refresh", rafraichirSession);
router.post("/auth/logout", logout);
router.get("/auth/me", verifyToken, me);
router.get("/auth/admin", verifyToken, requireRole("admin"), admin);
router.get("/reservations/pending/count", verifyToken, getNombreReservationEnAttente);
router.post("/reservations/consume", verifyToken, consommerReservation);
router.get("/reservations", verifyToken, getReservations);
router.put("/reservations/:id/valider", verifyToken, accepterReservation);
router.put("/reservations/:id/refuser", verifyToken, refuserReservation);

export default router;
