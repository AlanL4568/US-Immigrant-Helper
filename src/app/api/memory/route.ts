import { getServerSession } from "next-auth"
import { authOptions } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

// Memory storage API
// 记忆存储 API
export async function POST(req: Request) {
  const session = await getServerSession(authOptions)
  if (!session || !session.user) {
    return new NextResponse("Unauthorized", { status: 401 })
  }

  // Get user by email from session
  const userEmail = session.user.email
  if (!userEmail) {
      return new NextResponse("Unauthorized - No Email", { status: 401 })
  }
  
  const user = await prisma.user.findUnique({ where: { email: userEmail } })
  if (!user) {
      return new NextResponse("User not found", { status: 404 })
  }

  const { content, type } = await req.json()

  const memory = await prisma.memory.create({
    data: {
      userId: user.id,
      content,
      type: type || 'chat',
      // Store embedding as null for now, or handle if provided
      // 暂时将 embedding 存储为 null，或者如果提供则处理
    }
  })

  return NextResponse.json(memory)
}

// Get memories API
// 获取记忆 API
export async function GET(req: Request) {
    const session = await getServerSession(authOptions)
    if (!session || !session.user?.email) {
      return new NextResponse("Unauthorized", { status: 401 })
    }

    const user = await prisma.user.findUnique({ where: { email: session.user.email } })
    if (!user) {
        return new NextResponse("User not found", { status: 404 })
    }
  
    const memories = await prisma.memory.findMany({
      where: {
        userId: user.id
      },
      orderBy: {
        createdAt: 'desc'
      }
    })
  
    return NextResponse.json(memories)
}
