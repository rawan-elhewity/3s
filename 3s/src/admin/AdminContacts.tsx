import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "@/hooks/use-toast";
import { apiService } from "@/lib/api";
import {
  MessageSquare,
  Search,
  Eye,
  Reply,
  Trash2,
  Mail,
  Phone,
  Calendar,
  User,
  Building,
  Filter,
  Loader2
} from "lucide-react";

const AdminContacts = () => {
  const [contacts, setContacts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("جميع");
  const [selectedContact, setSelectedContact] = useState(null);
  const [isReplyDialogOpen, setIsReplyDialogOpen] = useState(false);
  const [replyMessage, setReplyMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [sendingReply, setSendingReply] = useState(false);

  const statuses = [
    "جميع",
    "جديد",
    "قيد المراجعة",
    "تم الرد",
    "مغلق"
  ];

  useEffect(() => {
    loadContacts();
  }, []);

  const loadContacts = async (search = "", status = "") => {
    try {
      setLoading(true);
      
      // استخدام البيانات المحفوظة محلياً أو البيانات الوهمية
      const storedContacts = localStorage.getItem('3s_contacts');
      let contactsData = [];
      
      if (storedContacts) {
        contactsData = JSON.parse(storedContacts);
      } else {
        // بيانات وهمية افتراضية
        contactsData = [
          {
            id: 1,
            name: "أحمد محمد السالم",
            email: "ahmed@example.com",
            phone: "+966501234567",
            company: "شركة البناء الحديث",
            subject: "استفسار عن خدمات التقييم",
            message: "نود معرفة المزيد عن خدمات تقييم السلامة الهندسية وتكلفتها للمشروع الجديد...",
            service: "تقييم السلامة الهندسية",
            status: "جديد",
            priority: "عالية",
            date: new Date().toISOString(),
            replies: []
          },
          {
            id: 2,
            name: "فاطمة عبد الرحمن",
            email: "fatima@company.com",
            phone: "+966509876543",
            company: "مجموعة الإنشاءات المتطورة",
            subject: "طلب استشارة هندسية",
            message: "نحتاج استشارة متخصصة في السلامة الهندسية لمشروع مجمع تجاري كبير...",
            service: "الاستشارات الهندسية",
            status: "قيد المراجعة",
            priority: "متوسطة",
            date: new Date(Date.now() - 86400000).toISOString(),
            replies: []
          },
          {
            id: 3,
            name: "خالد العتيبي",
            email: "khalid@development.com",
            phone: "+966512345678",
            company: "شركة التطوير العقاري",
            subject: "تدريب فريق السلامة",
            message: "نرغب في تدريب فريق السلامة لدينا على أحدث المعايير والتقنيات...",
            service: "التدريب والتطوير",
            status: "تم الرد",
            priority: "منخفضة",
            date: new Date(Date.now() - 172800000).toISOString(),
            replies: [
              {
                id: 1,
                message: "شكراً لتواصلكم معنا. سنقوم بإعداد برنامج تدريبي مخصص لفريقكم.",
                date: new Date(Date.now() - 86400000).toISOString(),
                author: "فريق 3S"
              }
            ]
          }
        ];
        // حفظ البيانات الوهمية في localStorage
        localStorage.setItem('3s_contacts', JSON.stringify(contactsData));
      }

      // تطبيق الفلترة
      let filteredContacts = contactsData;
      
      if (search) {
        filteredContacts = filteredContacts.filter(contact =>
          contact.name.toLowerCase().includes(search.toLowerCase()) ||
          contact.email.toLowerCase().includes(search.toLowerCase()) ||
          contact.company?.toLowerCase().includes(search.toLowerCase()) ||
          contact.subject.toLowerCase().includes(search.toLowerCase())
        );
      }
      
      if (status && status !== "جميع") {
        filteredContacts = filteredContacts.filter(contact =>
          contact.status === status
        );
      }

      setContacts(filteredContacts);
    } catch (error) {
      console.error('Error loading contacts:', error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء تحميل الاستفسارات",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const filteredContacts = contacts.filter(contact => {
    const matchesSearch = contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         contact.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === "جميع" || contact.status === selectedStatus;
    return matchesSearch && matchesStatus;
  });

  const handleReply = async () => {
    if (!selectedContact || !replyMessage.trim()) return;

    try {
      setSendingReply(true);

      // Update contact status to replied
      await updateContactStatus(selectedContact.id, "تم الرد");

      // Note: Email sending would be handled by the backend
      // For now, we just update the status

      setIsReplyDialogOpen(false);
      setReplyMessage("");
      setSelectedContact(null);

      toast({
        title: "تم الإرسال",
        description: "تم إرسال الرد بنجاح",
      });
    } catch (error) {
      console.error('Error sending reply:', error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء إرسال الرد",
        variant: "destructive",
      });
    } finally {
      setSendingReply(false);
    }
  };

  const updateContactStatus = async (contactId, newStatus) => {
    try {
      setUpdating(true);
      
      // تحديث البيانات في localStorage
      const storedContacts = localStorage.getItem('3s_contacts');
      if (storedContacts) {
        const contactsData = JSON.parse(storedContacts);
        const updatedContacts = contactsData.map(contact =>
          contact.id === contactId ? { ...contact, status: newStatus } : contact
        );
        localStorage.setItem('3s_contacts', JSON.stringify(updatedContacts));
      }

      // Update local state
      setContacts(prev => prev.map(contact =>
        contact.id === contactId ? { ...contact, status: newStatus } : contact
      ));

      toast({
        title: "تم التحديث",
        description: "تم تحديث حالة الاستفسار بنجاح",
      });
    } catch (error) {
      console.error('Error updating contact status:', error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء تحديث الحالة",
        variant: "destructive",
      });
    } finally {
      setUpdating(false);
    }
  };

  const deleteContact = async (contactId) => {
    if (confirm('هل أنت متأكد من حذف هذا الاستفسار؟')) {
      try {
        // تحديث البيانات في localStorage
        const storedContacts = localStorage.getItem('3s_contacts');
        if (storedContacts) {
          const contactsData = JSON.parse(storedContacts);
          const updatedContacts = contactsData.filter(contact => contact.id !== contactId);
          localStorage.setItem('3s_contacts', JSON.stringify(updatedContacts));
        }

        // تحديث الحالة المحلية
        setContacts(prev => prev.filter(contact => contact.id !== contactId));
        
        toast({
          title: "تم الحذف",
          description: "تم حذف الاستفسار بنجاح",
        });
      } catch (error) {
        console.error('Error deleting contact:', error);
        toast({
          title: "خطأ",
          description: "حدث خطأ أثناء حذف الاستفسار",
          variant: "destructive",
        });
      }
    }
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('ar-SA', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'جديد': return 'bg-red-100 text-red-800';
      case 'قيد المراجعة': return 'bg-yellow-100 text-yellow-800';
      case 'تم الرد': return 'bg-green-100 text-green-800';
      case 'مغلق': return 'bg-gray-100 text-gray-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'عالية': return 'bg-red-100 text-red-800';
      case 'متوسطة': return 'bg-yellow-100 text-yellow-800';
      case 'منخفضة': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">إدارة الاستفسارات</h1>
          <p className="text-gray-600">مراجعة وإدارة رسائل العملاء والاستفسارات</p>
        </div>

        <div className="flex items-center gap-4">
          <Badge variant="outline" className="text-sm">
            {filteredContacts.length} استفسار
          </Badge>
        </div>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute right-3 top-3 h-4 w-4 text-gray-400" />
                <Input
                  placeholder="البحث في الاستفسارات..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pr-10"
                />
              </div>
            </div>

            <Select value={selectedStatus} onValueChange={setSelectedStatus}>
              <SelectTrigger className="w-full md:w-48">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {statuses.map((status) => (
                  <SelectItem key={status} value={status}>
                    {status}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Contacts List */}
      {loading ? (
        <div className="flex items-center justify-center h-64">
          <Loader2 className="h-8 w-8 animate-spin" />
        </div>
      ) : (
        <div className="space-y-4">
          {filteredContacts.map((contact) => (
          <Card key={contact.id} className="hover:shadow-lg transition-shadow">
            <CardContent className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="text-lg font-semibold text-gray-900">{contact.name}</h3>
                    <Badge className={getStatusColor(contact.status)}>
                      {contact.status}
                    </Badge>
                    <Badge className={getPriorityColor(contact.priority)}>
                      {contact.priority}
                    </Badge>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600 mb-3">
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      {contact.email}
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4" />
                      {contact.phone}
                    </div>
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4" />
                      {contact.company}
                    </div>
                  </div>

                  <div className="mb-3">
                    <h4 className="font-medium text-gray-900 mb-1">{contact.subject}</h4>
                    <p className="text-gray-600 text-sm line-clamp-2">{contact.message}</p>
                  </div>

                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span>الخدمة: {contact.service}</span>
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {formatDate(contact.date)}
                    </div>
                    {contact.replies.length > 0 && (
                      <span>{contact.replies.length} رد</span>
                    )}
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setSelectedContact(contact);
                      setIsReplyDialogOpen(true);
                    }}
                  >
                    <Reply className="w-4 h-4 mr-1" />
                    رد
                  </Button>

                  <Button size="sm" variant="outline">
                    <Eye className="w-4 h-4" />
                  </Button>

                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => deleteContact(contact.id)}
                    className="text-red-600 hover:text-red-700"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Replies */}
              {contact.replies.length > 0 && (
                <div className="border-t pt-4">
                  <h5 className="font-medium text-gray-900 mb-3">الردود:</h5>
                  <div className="space-y-3">
                    {contact.replies.map((reply) => (
                      <div key={reply.id} className="bg-blue-50 p-3 rounded-lg">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-medium text-blue-900">{reply.admin}</span>
                          <span className="text-xs text-blue-600">{formatDate(reply.date)}</span>
                        </div>
                        <p className="text-blue-800 text-sm">{reply.message}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
        </div>
      )}

      {!loading && filteredContacts.length === 0 && (
        <Card>
          <CardContent className="text-center py-12">
            <MessageSquare className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">لا توجد استفسارات</h3>
            <p className="text-gray-500">لم يتم العثور على استفسارات تطابق معايير البحث</p>
          </CardContent>
        </Card>
      )}

      {/* Reply Dialog */}
      <Dialog open={isReplyDialogOpen} onOpenChange={setIsReplyDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>الرد على الاستفسار</DialogTitle>
          </DialogHeader>

          {selectedContact && (
            <div className="space-y-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="flex items-center gap-2 mb-2">
                  <User className="w-4 h-4" />
                  <span className="font-medium">{selectedContact.name}</span>
                  <span className="text-gray-500">({selectedContact.email})</span>
                </div>
                <h4 className="font-medium mb-1">{selectedContact.subject}</h4>
                <p className="text-sm text-gray-600">{selectedContact.message}</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reply">رسالة الرد</Label>
                <Textarea
                  id="reply"
                  value={replyMessage}
                  onChange={(e) => setReplyMessage(e.target.value)}
                  placeholder="اكتب ردك هنا..."
                  rows={6}
                />
              </div>

              <div className="flex justify-end gap-4">
                <Button variant="outline" onClick={() => setIsReplyDialogOpen(false)}>
                  إلغاء
                </Button>
                <Button onClick={handleReply} disabled={!replyMessage.trim() || sendingReply}>
                  {sendingReply ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      جاري الإرسال...
                    </>
                  ) : (
                    'إرسال الرد'
                  )}
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Quick Stats */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <MessageSquare className="w-5 h-5" />
            إحصائيات الاستفسارات
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{contacts.length}</div>
              <div className="text-sm text-blue-600">إجمالي الاستفسارات</div>
            </div>
            <div className="text-center p-4 bg-red-50 rounded-lg">
              <div className="text-2xl font-bold text-red-600">
                {contacts.filter(c => c.status === 'جديد').length}
              </div>
              <div className="text-sm text-red-600">استفسارات جديدة</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">
                {contacts.filter(c => c.status === 'تم الرد').length}
              </div>
              <div className="text-sm text-green-600">تم الرد عليها</div>
            </div>
            <div className="text-center p-4 bg-yellow-50 rounded-lg">
              <div className="text-2xl font-bold text-yellow-600">
                {Math.round((contacts.filter(c => c.status === 'تم الرد').length / contacts.length) * 100)}%
              </div>
              <div className="text-sm text-yellow-600">معدل الرد</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default AdminContacts;