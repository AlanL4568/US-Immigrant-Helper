import { prisma } from "@/lib/prisma"
import bcrypt from "bcrypt"
import { NextResponse } from "next/server"
import nodemailer from "nodemailer"

// Helper to verify reCAPTCHA
async function verifyRecaptcha(token: string) {
  const secret = process.env.RECAPTCHA_SECRET_KEY
  if (!secret) {
    console.warn("RECAPTCHA_SECRET_KEY not set, skipping verification (Dev mode)")
    return true
  }

  try {
    const res = await fetch(`https://www.google.com/recaptcha/api/siteverify?secret=${secret}&response=${token}`, {
      method: 'POST'
    })
    const data = await res.json()
    return data.success
  } catch (error) {
    console.error("reCAPTCHA verification error:", error)
    return false
  }
}

// Helper to send welcome email
async function sendWelcomeEmail(email: string, name: string) {
  // Use environment variables for email configuration
  const smtpHost = process.env.SMTP_HOST || 'smtp.gmail.com'
  const smtpPort = parseInt(process.env.SMTP_PORT || '587')
  const smtpUser = process.env.SMTP_USER
  const smtpPass = process.env.SMTP_PASS

  if (!smtpUser || !smtpPass) {
    console.log("==================================================")
    console.log(`[MOCK EMAIL] To: ${email}`)
    console.log(`Subject: Welcome to NC Newcomer Helper!`)
    console.log(`Body: Hi ${name}, welcome to the community!`)
    console.log("==================================================")
    console.warn("SMTP credentials not set. Email logged instead of sent.")
    return
  }

  const transporter = nodemailer.createTransport({
    host: smtpHost,
    port: smtpPort,
    secure: smtpPort === 465, // true for 465, false for other ports
    auth: {
      user: smtpUser,
      pass: smtpPass,
    },
  })

  try {
    await transporter.sendMail({
      from: `"NC Newcomer Helper" <${smtpUser}>`,
      to: email,
      subject: "Welcome to NC Newcomer Helper! / 欢迎加入 NC 新移民助手",
      html: `
        <div style="font-family: sans-serif; padding: 20px; color: #333;">
          <h2 style="color: #1976d2;">Welcome to NC Newcomer Helper!</h2>
          <p>Hi ${name || 'Friend'},</p>
          <p>Congratulations! Your account has been successfully created. We are here to help you settle in North Carolina smoothly.</p>
          <p>Feel free to explore our Knowledge Base or ask our AI assistant for help.</p>
          <br/>
          <hr/>
          <h2 style="color: #1976d2;">欢迎来到 NC 新移民助手！</h2>
          <p>你好 ${name || '朋友'}，</p>
          <p>恭喜！您的账号已成功创建。我们将致力于帮助您顺利在北卡罗莱纳安家落户。</p>
          <p>请随意浏览我们的指南库或向 AI 助手寻求帮助。</p>
          <br/>
          <p style="font-size: 0.9em; color: #666;">- The NC Newcomer Helper Team</p>
        </div>
      `
    })
    console.log(`Welcome email sent to ${email}`)
  } catch (error) {
    console.error("Failed to send email:", error)
  }
}

// User registration API
// 用户注册 API
export async function POST(req: Request) {
  try {
    const { email, password, name, captchaToken } = await req.json()

    if (!email || !password) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Verify reCAPTCHA
    const isHuman = await verifyRecaptcha(captchaToken)
    if (!isHuman) {
      return NextResponse.json({ error: "reCAPTCHA verification failed / 验证码验证失败" }, { status: 400 })
    }

    const existingUser = await prisma.user.findUnique({
      where: { email }
    })

    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 })
    }

    const hashed = await bcrypt.hash(password, 10)

    const user = await prisma.user.create({
      data: {
        email,
        name,
        password: hashed
      }
    })

    // Send welcome email (async, don't block response)
    sendWelcomeEmail(email, name || '').catch(err => console.error("Email send error async:", err))

    // Return user without password
    const { password: _, ...userWithoutPassword } = user

    return NextResponse.json(userWithoutPassword)
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
