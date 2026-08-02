export default function MessageDetailPage({ params }: { params: { messageId: string } }) {
  return <main style={{ padding: 24 }}>Message Detail: {params.messageId}</main>;
}
