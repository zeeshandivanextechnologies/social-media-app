import { Router } from 'express';
import {
  appConfigController,
  changeEmailController,
  changePasswordController,
  checkUsernameController,
  claimUsernameController,
  completeProfileController,
  forgotPasswordController,
  getConnectionsController,
  getInterestsController,
  getMeController,
  googleAuthController,
  loginController,
  profileQrController,
  publicProfileController,
  rateAppController,
  registerController,
  removeFollowerController,
  resetPasswordController,
  saveInterestsController,
  savePermissionsController,
  setup2faController,
  suggestedCreatorsController,
  toggleFollowController,
  updatePhoneController,
  usernameSuggestionsController,
  verify2faController,
  verifyOtpController,
} from './auth.controller';

const router = Router();

router.get('/app-config', appConfigController);
router.post('/register', registerController);
router.post('/login', loginController);
router.post('/google', googleAuthController);
router.get('/me', getMeController);
router.get('/public-profile', publicProfileController);
router.get('/profile-qr', profileQrController);
router.post('/forgot-password', forgotPasswordController);
router.post('/reset-password', resetPasswordController);
router.post('/verify-otp', verifyOtpController);
router.post('/claim-username', claimUsernameController);
router.get('/check-username', checkUsernameController);
router.get('/username-suggestions', usernameSuggestionsController);
router.post('/complete-profile', completeProfileController);
router.post('/update-phone', updatePhoneController);
router.post('/change-email', changeEmailController);
router.post('/change-password', changePasswordController);
router.get('/interests', getInterestsController);
router.post('/save-interests', saveInterestsController);
router.get('/suggested-creators', suggestedCreatorsController);
router.post('/toggle-follow', toggleFollowController);
router.get('/connections', getConnectionsController);
router.post('/remove-follower', removeFollowerController);
router.post('/rate-app', rateAppController);
router.post('/save-permissions', savePermissionsController);
router.post('/2fa/setup', setup2faController);
router.post('/2fa/verify', verify2faController);

export default router;
