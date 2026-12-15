import express from 'express';
import { getProfile, userLogin, userLogout, userRegister } from '../controller/userController.js';
import isAuthenticated from '../middleware/isAuth.js';

const router = express.Router();

router.post('/register', userRegister);
router.post("/login", userLogin);
router.get("/get",isAuthenticated, getProfile);
router.get("/logout", userLogout);

export default router;