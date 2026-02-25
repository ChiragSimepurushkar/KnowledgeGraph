const VerificationEmail = (name, verifyCode) => {
    return `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
        <h2 style="color: #4F46E5; text-align: center;">Verify Your Email Address</h2>
        <p style="font-size: 16px; color: #333;">Hi ${name},</p>
        <p style="font-size: 16px; color: #333;">Thank you for registering. Please use the following One-Time Password (OTP) to verify your email address. This code is valid for 10 minutes.</p>
        <div style="text-align: center; margin: 20px 0;">
          <span style="display: inline-block; font-size: 24px; font-weight: bold; color: #fff; background-color: #4F46E5; padding: 10px 20px; border-radius: 8px; letter-spacing: 2px;">
            ${verifyCode}
          </span>
        </div>
        <p style="font-size: 14px; color: #666; text-align: center;">If you did not request this verification, please ignore this email.</p>
        <hr style="border: none; border-top: 1px solid #eee; margin: 20px 0;" />
        <p style="font-size: 12px; color: #999; text-align: center;">Knowledge Graph Builder Team</p>
      </div>
    `;
};

export default VerificationEmail;
