import express from 'express';
import { getProfile, userLogin, userLogout, userRegister } from '../controller/userController.js';
import isAuthenticated from '../middleware/isAuth.js';

const userRouter = express.Router();

userRouter.post('/register', userRegister);
userRouter.post("/login", userLogin);
userRouter.get("/get",isAuthenticated, getProfile);
userRouter.get("/logout", userLogout);

export default userRouter;