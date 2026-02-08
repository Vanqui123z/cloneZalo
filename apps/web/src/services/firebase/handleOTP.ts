import {
  signInWithPhoneNumber,
  RecaptchaVerifier,
  type ConfirmationResult,
} from "firebase/auth";
import { auth } from "./firebase";

let recaptchaVerifier: RecaptchaVerifier | null = null;
let confirmationResult: ConfirmationResult | null = null;

const getRecaptchaVerifier = () => {
  if (!recaptchaVerifier) {
    recaptchaVerifier = new RecaptchaVerifier(
      auth,
      "recaptcha-container",
      { size: "invisible" }
    );
    recaptchaVerifier.render();
  }
  return recaptchaVerifier;
};

export const sendOTP = async (phone: string) => {
  const verifier = getRecaptchaVerifier();
  confirmationResult = await signInWithPhoneNumber(auth, phone, verifier);
};

export const verifyOTP = async (otp: string) => {
  if (!confirmationResult) {
    throw new Error("OTP chưa được gửi");
  }

  const result = await confirmationResult.confirm(otp);
  const idToken = await result.user.getIdToken();

  await fetch("http://localhost:3000/api/auth/verify-otp", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ idToken }),
  });

  console.log("Verified user:", result.user);
  return result.user;
};
