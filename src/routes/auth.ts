// import express from 'express';
// import { register, login, getMe } from '../controllers/authController';
// import { registerValidation, loginValidation } from '../middleware/validation';
// import { protect } from '../middleware/auth';
// import { validate } from '../middleware/validation';

// const router = express.Router();

// router.post('/register', validate(registerValidation), register);
// router.post('/login', validate(loginValidation), login);
// router.get('/me', protect, getMe);

// export default router;

import express from 'express';
import { register, login, getMe } from '../controllers/authController';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/me', getMe);

export default router;