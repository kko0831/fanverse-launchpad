import { redirect } from "next/navigation";

interface CommunityPostRedirectPageProps {
  params: {
    postId: string;
  };
}

export default function CommunityPostRedirectPage({
  params,
}: CommunityPostRedirectPageProps) {
  redirect(`/fan/community/${params.postId}`);
}
