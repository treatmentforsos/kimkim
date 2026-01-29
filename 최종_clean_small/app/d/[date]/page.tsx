import chats from "@/data/chats.json";
import index from "@/data/index.json";
import ChatRoom from "@/components/ChatRoom";

export default function DayPage({ params }: { params: { date: string } }) {
  const date = params.date;
  const items = (chats as any)[date] ?? [];

  const dates = index.dates;
  const i = dates.indexOf(date);
  const prev = i > 0 ? dates[i - 1] : null;
  const next = i >= 0 && i < dates.length - 1 ? dates[i + 1] : null;

  return <ChatRoom date={date} items={items} prev={prev} next={next} />;
}
