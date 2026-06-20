-- CreateTable ArtistSelection
CREATE TABLE "artist_selections" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "artistId" TEXT NOT NULL,
    "active" BOOLEAN NOT NULL DEFAULT true,
    "selectedAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "endedAt" TIMESTAMP(3),

    CONSTRAINT "artist_selections_pkey" PRIMARY KEY ("id")
);

-- CreateTable MessageRecipient
CREATE TABLE "message_recipients" (
    "id" TEXT NOT NULL,
    "messageId" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "deliveredAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "readAt" TIMESTAMP(3),

    CONSTRAINT "message_recipients_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "artist_selections_userId_artistId_key" ON "artist_selections"("userId", "artistId");

-- CreateIndex
CREATE INDEX "artist_selections_userId_active_idx" ON "artist_selections"("userId", "active");

-- CreateIndex
CREATE INDEX "artist_selections_artistId_active_idx" ON "artist_selections"("artistId", "active");

-- CreateIndex
CREATE UNIQUE INDEX "message_recipients_messageId_userId_key" ON "message_recipients"("messageId", "userId");

-- CreateIndex
CREATE INDEX "message_recipients_userId_readAt_idx" ON "message_recipients"("userId", "readAt");

-- CreateIndex
CREATE INDEX "message_recipients_messageId_idx" ON "message_recipients"("messageId");

-- AddForeignKey
ALTER TABLE "artist_selections" ADD CONSTRAINT "artist_selections_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "artist_selections" ADD CONSTRAINT "artist_selections_artistId_fkey" FOREIGN KEY ("artistId") REFERENCES "artists"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "message_recipients" ADD CONSTRAINT "message_recipients_messageId_fkey" FOREIGN KEY ("messageId") REFERENCES "artist_messages"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "message_recipients" ADD CONSTRAINT "message_recipients_userId_fkey" FOREIGN KEY ("userId") REFERENCES "users"("id") ON DELETE CASCADE ON UPDATE CASCADE;
