export default function CommunityDetailPage({ params }: { params: { postId: string } }) {
  return <main style={{ padding: 24 }}>Post Detail: {params.postId}</main>;
}
