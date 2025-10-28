import { Resend } from "resend";
import { ENV } from "./env.js";

export const resendClient = new Resend('re_UcsrjbtB_8CPvTn3DJbmi2mFXE3Yfq7JRn');

export const sender = {
  email: ENV.EMAIL_FROM,
  name: ENV.EMAIL_FROM_NAME,
};
