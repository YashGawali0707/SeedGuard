import smtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
import os
from dotenv import load_dotenv

load_dotenv()

def send_otp_email(target_email, otp):
    sender_email = os.getenv('MAIL_USERNAME')
    sender_password = os.getenv('MAIL_PASSWORD')
    smtp_server = os.getenv('MAIL_SERVER', 'smtp.gmail.com')
    smtp_port = int(os.getenv('MAIL_PORT', 587))

    if not sender_email or not sender_password:
        print("Email credentials not set. Skipping email sending.")
        return False

    message = MIMEMultipart("alternative")
    message["Subject"] = "SeedGuard - Your OTP Verification Code"
    message["From"] = sender_email
    message["To"] = target_email

    text = f"Your OTP for SeedGuard registration is: {otp}. It is valid for 5 minutes."
    html = f"""
    <html>
      <body>
        <h2 style="color: #2e7d32;">SeedGuard Verification</h2>
        <p>Hello,</p>
        <p>Thank you for choosing SeedGuard. Your verification code is:</p>
        <div style="font-size: 24px; font-weight: bold; background: #f1f8e9; padding: 10px; border-radius: 5px; display: inline-block;">
          {otp}
        </div>
        <p>This code is valid for 5 minutes.</p>
        <p>Best regards,<br>The SeedGuard Team</p>
      </body>
    </html>
    """

    part1 = MIMEText(text, "plain")
    part2 = MIMEText(html, "html")
    message.attach(part1)
    message.attach(part2)

    try:
        with smtplib.SMTP(smtp_server, smtp_port) as server:
            server.starttls()
            server.login(sender_email, sender_password)
            server.sendmail(sender_email, target_email, message.as_string())
        return True
    except Exception as e:
        print(f"Error sending email: {e}")
        return False
