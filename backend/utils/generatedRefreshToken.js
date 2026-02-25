import jwt from 'jsonwebtoken';
import UserModel from '../models/user.model.js';

const generatedRefreshToken = async (userId) => {
    // Generate a refresh token valid for 7 days
    const token = await jwt.sign({ id: userId }, process.env.SECRET_KEY_REFRESH_TOKEN, { expiresIn: "7d" });

    // Assuming we want to store it in DB using our wrapper model
    await UserModel.findByIdAndUpdate(userId, { refresh_token: token });

    return token;
}

export default generatedRefreshToken;
