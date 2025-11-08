import express from 'express';

import {
  ResetPassword,
  SignIn,
  SignUp,
} from '../controllers/auth';

import { authenticateAuthToken } from '../middleware/auth';
import catchResponse from '../utils/catch-response';

const router = express.Router();


router.post('/reset-password', authenticateAuthToken, async (req, res) => {
  try {
    const {
      _id: userId
    } = req.user;

    const {
      password
    } = req.body;

    const response = await ResetPassword({
      userId,
      password
    });

    const { message } = response;
    res.status(200).json({ message });
  } catch (err) {
    await catchResponse({
      res,
      err
    });
  }
});

router.post('/sign-in', async (req, res) => {
  try {
    const {
      email,
      password
    } = req.body;
    const response = await SignIn({
      email,
      password
    });
    const { token, user } = response;
    res.status(200).send({ token, user });
  } catch (err) {
    await catchResponse({
      res,
      err
    });
  }
});

router.post('/sign-up', async (req, res) => {
  try {
    const signUp = await SignUp(req.body)
    return res.status(200).send(signUp);

  } catch (err) {
    await catchResponse({
      res,
      err
    });
  }
});

export default router;
