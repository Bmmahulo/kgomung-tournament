import { createClient } from "@/lib/supabase/server";
import { NewsAnnouncement } from "@/lib/types/database";
import { MOCK_NEWS } from "@/lib/mock-data";
import { Card } from "@/components/ui/card";
import { Newspaper } from "lucide-react";

export default async function NewsPage() {
  let news: NewsAnnouncement[] = [];

  try {
    const supabase = await createClient();
    const { data } = await supabase
      .from("news_announcements")
      .select("*")
      .eq("is_published", true)
      .order("published_at", { ascending: false });
    news = (data && data.length > 0 ? data : MOCK_NEWS) as NewsAnnouncement[];
  } catch {
    news = MOCK_NEWS;
  }

  return (
    <div className="container mx-auto max-w-5xl px-4 py-8 space-y-6">
      <div className="border-b border-slate-800 pb-5">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <Newspaper className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-white">Tournament News & Media</h1>
            <p className="text-xs sm:text-sm text-slate-400">Official press releases and announcements</p>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        {news.map((item) => (
          <Card key={item.id} className="p-6 space-y-3">
            <h2 className="text-xl font-bold text-white hover:text-amber-400 transition-colors">
              {item.title}
            </h2>
            {item.summary && <p className="text-sm text-slate-300">{item.summary}</p>}
            <div className="text-xs text-slate-500">
              Published on {new Date(item.published_at || item.created_at).toLocaleDateString()}
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
