import { redirect } from "next/navigation";

interface MessageRedirectPageProps {
  params: {
    messageId: string;
  };
}

export default function MessageRedirectPage({
  params,
}: MessageRedirectPageProps) {
  redirect(`/fan/messages/${params.messageId}`);
}
