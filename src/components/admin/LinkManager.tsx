import { useState, useEffect } from "react";
import { supabase } from '../../integrations/supabase/client';
import { Search, Edit2, Trash2, Save, X, ExternalLink } from "lucide-react";
import { Input } from '../../components/ui/input';
import { useToast } from '../../hooks/use-toast';

interface ContentItem {
  id: number;
  title: string;
  category: string;
  language: string | null;
  url: string | null;
  source: string | null;
}

const ITEMS_PER_PAGE = 20;

const LinkManager = () => {
  const [items, setItems] = useState<ContentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editData, setEditData] = useState<Partial<ContentItem>>({});
  const { toast } = useToast();

  useEffect(() => {
    fetchItems();
  }, [search, page]);

  const fetchItems = async () => {
    setLoading(true);
    let query = supabase.from("content_library").select("*", { count: "exact" });
    if (search) query = query.ilike("title", `%${search}%`);
    const from = (page - 1) * ITEMS_PER_PAGE;
    const { data, count } = await query.order("id").range(from, from + ITEMS_PER_PAGE - 1);
    if (data) setItems(data as unknown as ContentItem[]);
    setTotal(count || 0);
    setLoading(false);
  };

  const startEdit = (item: ContentItem) => {
    setEditingId(item.id);
    setEditData({ title: item.title, category: item.category, url: item.url, language: item.language });
  };

  const saveEdit = async () => {
    if (!editingId) return;
    const { error } = await supabase.from("content_library").update(editData).eq("id", editingId);
    if (error) {
      toast({ title: "خطأ", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "تم التحديث بنجاح" });
      setEditingId(null);
      fetchItems();
    }
  };

  const deleteItem = async (id: number) => {
    if (!confirm("هل أنت متأكد من الحذف؟")) return;
    const { error } = await supabase.from("content_library").delete().eq("id", id);
    if (error) {
      toast({ title: "خطأ", description: error.message, variant: "destructive" });
    } else {
      toast({ title: "تم الحذف" });
      fetchItems();
    }
  };

  const totalPages = Math.ceil(total / ITEMS_PER_PAGE);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="ابحث في الروابط..."
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
            className="pr-10"
          />
        </div>
        <span className="text-sm text-gray-500 whitespace-nowrap">{total} سجل</span>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-3 text-right font-bold text-gray-600">العنوان</th>
              <th className="p-3 text-right font-bold text-gray-600 w-24">التصنيف</th>
              <th className="p-3 text-right font-bold text-gray-600 w-16">اللغة</th>
              <th className="p-3 text-center font-bold text-gray-600 w-28">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td colSpan={4} className="p-8 text-center text-gray-400">جاري التحميل...</td></tr>
            ) : items.map((item) => (
              <tr key={item.id} className="border-b hover:bg-gray-50">
                {editingId === item.id ? (
                  <>
                    <td className="p-2">
                      <Input value={editData.title || ""} onChange={(e) => setEditData({ ...editData, title: e.target.value })} className="text-sm" />
                    </td>
                    <td className="p-2">
                      <Input value={editData.category || ""} onChange={(e) => setEditData({ ...editData, category: e.target.value })} className="text-sm" />
                    </td>
                    <td className="p-2">
                      <Input value={editData.language || ""} onChange={(e) => setEditData({ ...editData, language: e.target.value })} className="text-sm w-16" />
                    </td>
                    <td className="p-2 text-center">
                      <button onClick={saveEdit} className="p-1.5 text-green-600 hover:bg-green-50 rounded"><Save size={14} /></button>
                      <button onClick={() => setEditingId(null)} className="p-1.5 text-gray-400 hover:bg-gray-100 rounded"><X size={14} /></button>
                    </td>
                  </>
                ) : (
                  <>
                    <td className="p-3">
                      <div className="flex items-center gap-2">
                        <span className="line-clamp-1">{item.title}</span>
                        {item.url && <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-[#622599] shrink-0"><ExternalLink size={12} /></a>}
                      </div>
                    </td>
                    <td className="p-3 text-gray-500">{item.category}</td>
                    <td className="p-3 text-gray-500">{item.language}</td>
                    <td className="p-3 text-center">
                      <button onClick={() => startEdit(item)} className="p-1.5 text-blue-600 hover:bg-blue-50 rounded"><Edit2 size={14} /></button>
                      <button onClick={() => deleteItem(item.id)} className="p-1.5 text-red-500 hover:bg-red-50 rounded"><Trash2 size={14} /></button>
                    </td>
                  </>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2">
          <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="px-3 py-1 rounded bg-gray-100 text-sm disabled:opacity-30">السابق</button>
          <span className="text-sm text-gray-500">{page} / {totalPages}</span>
          <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="px-3 py-1 rounded bg-gray-100 text-sm disabled:opacity-30">التالي</button>
        </div>
      )}
    </div>
  );
};

export default LinkManager;
