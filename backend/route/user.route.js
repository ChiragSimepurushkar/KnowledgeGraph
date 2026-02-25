import { Router } from 'express'
import {
    registerUserController,
    verifyEmailController,
    authWithGoogle,
    loginUserController,
    logoutController,
    userAvatarController,
    removeImageFromCloudinary,
    updateUserDetails,
    forgotPasswordController,
    verifyForgotPasswordOtp,
    resetPassword,
    refreshToken,
    userDetails,
    addReview,
    getReviews,
    getAllReviews,
    getAllUsers,
    deleteMultiple
} from '../controllers/user.controller.js'
import auth from '../middlewares/auth.middleware.js'
import multer from 'multer';

// Configuring simple multer as an example, you might want custom config from utils
const upload = multer({ dest: 'uploads/' });

const userRouter = Router()

userRouter.post('/register', registerUserController)
userRouter.post('/verify-email', verifyEmailController)
userRouter.post('/login', loginUserController)
userRouter.get('/logout', auth, logoutController)
userRouter.put('/upload-avatar', auth, upload.array('avatar'), userAvatarController)
userRouter.delete('/remove-avatar', auth, removeImageFromCloudinary)
userRouter.put('/update-user', auth, updateUserDetails)
userRouter.post('/forgot-password', forgotPasswordController)
userRouter.post('/verify-forgot-password-otp', verifyForgotPasswordOtp)
userRouter.post('/reset-password', resetPassword)
userRouter.post('/auth-google', authWithGoogle)
userRouter.get('/refresh-token', refreshToken)
userRouter.get('/user-details', auth, userDetails)

userRouter.post('/add-review', auth, addReview)
userRouter.get('/get-reviews', getReviews)
userRouter.get('/get-all-reviews', getAllReviews)

userRouter.get('/all-users', getAllUsers)
userRouter.delete('/delete-multiple', auth, deleteMultiple)

export default userRouter
