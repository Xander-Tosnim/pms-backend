import 'dotenv/config';
import * as nodemailer from 'nodemailer';
import { Injectable } from '@nestjs/common';

@Injectable()
export class MailService {
    private transporter = nodemailer.createTransport({
        host: process.env.MAIL_HOST,
        port: Number(process.env.MAIL_PORT),
        secure: false,
        auth: { user: process.env.MAIL_USER, pass: process.env.MAIL_PASS }
    });

    async sendVerificationEmail(email: string, token: string) {
        const verifyUrl = `http://localhost:3001/verify?token=${token}`;
        await this.transporter.sendMail({
            from: `"PMS" <${process.env.MAIL_FROM}>`,
            to: email,
            subject: 'Verify your PMS login',
            html: `
                <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111827; line-height: 1.5; max-width: 520px; margin: 0 auto; padding: 24px; background: #f7fafc; border-radius: 16px; box-shadow: 0 20px 40px rgba(15, 23, 42, 0.08);">
                    <div style="background: #ffffff; border-radius: 16px; padding: 28px; border: 1px solid #e5e7eb;">
                        <h2 style="margin: 0 0 12px; font-size: 24px; color: #1f2937;">PMS login verification</h2>
                        <p style="margin: 0 0 18px; color: #4b5563;">Hey there! Click the button below to finish signing in.</p>
                        <a href="${verifyUrl}" style="display: inline-block; padding: 12px 22px; background: #2563eb; color: #ffffff; text-decoration: none; border-radius: 10px; font-weight: 600;">Verify Login</a>
                        <div style="margin: 22px 0 0; padding: 16px; background: #eff6ff; border-radius: 12px; border: 1px solid #dbeafe; color: #1d4ed8;">
                            <p style="margin: 0 0 8px; font-weight: 600;">Or use this code:</p>
                            <p style="margin: 0; font-size: 12px; letter-spacing: 0.05em;">${token}</p>
                        </div>
                        <p style="margin: 22px 0 6px; color: #6b7280;">This link expires in 15 minutes.</p>
                        <p style="margin: 0; color: #6b7280;">If you didn't request this, just ignore the message.</p>
                    </div>
                </div>
            `
        });
    }

    async sendInvitationEmail(email: string) {
        const inviteUrl = `http://localhost:3001/register?email=${encodeURIComponent(email)}`;
        await this.transporter.sendMail({
            from: `"PMS" <${process.env.MAIL_FROM}>`,
            to: email,
            subject: 'You’re invited to PMS',
            html: `
                <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111827; line-height: 1.5; max-width: 520px; margin: 0 auto; padding: 24px; background: #f7fafc; border-radius: 16px; box-shadow: 0 20px 40px rgba(15, 23, 42, 0.08);">
                    <div style="background: #ffffff; border-radius: 16px; padding: 28px; border: 1px solid #e5e7eb;">
                        <h2 style="margin: 0 0 12px; font-size: 24px; color: #1f2937;">You’ve been invited to PMS</h2>
                        <p style="margin: 0 0 18px; color: #4b5563;">Welcome! Someone on PMS has invited you to join the app so you can manage properties together.</p>
                        <a href="${inviteUrl}" style="display: inline-block; padding: 12px 22px; background: #2563eb; color: #ffffff; text-decoration: none; border-radius: 10px; font-weight: 600;">Create your account</a>
                        <div style="margin: 22px 0 0; padding: 16px; background: #eff6ff; border-radius: 12px; border: 1px solid #dbeafe; color: #1d4ed8;">
                            <p style="margin: 0 0 8px; font-weight: 600;">Register with this link:</p>
                            <p style="margin: 0; word-break: break-all; font-size: 14px;">${inviteUrl}</p>
                        </div>
                        <p style="margin: 22px 0 6px; color: #6b7280;">This link lets you create an account in just a few easy steps.</p>
                        <p style="margin: 0; color: #6b7280;">If you weren’t expecting this invite, feel free to ignore this email.</p>
                    </div>
                </div>
            `
        });
    }

    async testConnection() {
        try {
            await this.transporter.verify();
            console.log('SMTP connection successful!');
            return 'SMTP OK';
        } catch (error) {
            console.error('SMTP connection failed:', error);
            return error;
        }
    }
}
