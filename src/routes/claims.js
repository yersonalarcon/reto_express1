import express from 'express';
import { 
  createClaim, 
  getClaims, 
  getClaim, 
  updateClaim 
} from '../controllers/claimController.js';
import { validateClaim, validateUser } from '../../helpers/validation.js';

const router = express.Router();

// Asegúrate de que estas rutas estén definidas así:
router.post('/', validateUser, validateClaim, createClaim);
router.get('/', getClaims);
router.get('/:id', getClaim);
router.put('/:id', updateClaim);

export default router;