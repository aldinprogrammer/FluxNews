export async function sendOtpEmail(toEmail: string, otpCode: string, userName: string) {
  const apiKey = process.env.MAILJET_API_KEY;
  const apiSecret = process.env.MAILJET_API_SECRET;
  const senderEmail = process.env.SENDER_EMAIL;

  if (!apiKey || !apiSecret || !senderEmail) {
    console.error("Mailjet credentials are not set in .env");
    return false;
  }

  const authHeader = 'Basic ' + Buffer.from(`${apiKey}:${apiSecret}`).toString('base64');

  const response = await fetch('https://api.mailjet.com/v3.1/send', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': authHeader
    },
    body: JSON.stringify({
      Messages: [
        {
          From: {
            Email: senderEmail,
            Name: "Flux News"
          },
          To: [
            {
              Email: toEmail,
              Name: userName
            }
          ],
          Subject: "Kode Verifikasi (OTP) Flux News Anda",
          TextPart: `Halo ${userName}, kode verifikasi Anda adalah: ${otpCode}`,
          HTMLPart: `
            <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #eee; border-radius: 10px;">
              <h2 style="color: #1a5d43; text-align: center;">Selamat Datang di Flux News!</h2>
              <p>Halo <strong>${userName}</strong>,</p>
              <p>Terima kasih telah mendaftar. Untuk menyelesaikan pendaftaran Anda, silakan masukkan kode verifikasi (OTP) 6-digit berikut di halaman verifikasi:</p>
              <div style="background-color: #f4f4f4; padding: 15px; text-align: center; font-size: 24px; font-weight: bold; letter-spacing: 5px; border-radius: 5px; margin: 20px 0;">
                ${otpCode}
              </div>
              <p style="color: #666; font-size: 12px; text-align: center;">Kode ini akan kadaluarsa dalam 10 menit. Tolong jangan bagikan kode ini ke siapapun.</p>
              <hr style="border: 0; border-top: 1px solid #eee; margin: 20px 0;" />
              <p style="color: #999; font-size: 12px; text-align: center;">&copy; ${new Date().getFullYear()} Flux News. Hak cipta dilindungi undang-undang.</p>
            </div>
          `
        }
      ]
    })
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error("Mailjet Error:", errorData);
    return false;
  }

  return true;
}
