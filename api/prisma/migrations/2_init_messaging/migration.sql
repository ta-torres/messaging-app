-- CreateSchema
CREATE SCHEMA IF NOT EXISTS "public";

-- CreateTable
CREATE TABLE "public"."msg_users" (
    "id" TEXT NOT NULL,
    "email" TEXT,
    "username" TEXT NOT NULL,
    "password" TEXT,
    "firstName" TEXT,
    "lastName" TEXT,
    "avatarUrl" TEXT,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "msg_users_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "public"."msg_messages" (
    "id" TEXT NOT NULL,
    "content" TEXT NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,
    "senderId" TEXT NOT NULL,
    "receiverId" TEXT NOT NULL,

    CONSTRAINT "msg_messages_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "msg_users_email_key" ON "public"."msg_users"("email");

-- CreateIndex
CREATE UNIQUE INDEX "msg_users_username_key" ON "public"."msg_users"("username");

-- AddForeignKey
ALTER TABLE "public"."msg_messages" ADD CONSTRAINT "msg_messages_senderId_fkey" FOREIGN KEY ("senderId") REFERENCES "public"."msg_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "public"."msg_messages" ADD CONSTRAINT "msg_messages_receiverId_fkey" FOREIGN KEY ("receiverId") REFERENCES "public"."msg_users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

