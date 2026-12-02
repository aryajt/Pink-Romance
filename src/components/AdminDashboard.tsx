import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  Heart,
  Calendar,
  TrendingUp,
  Search,
  Download,
  X,
  Eye,
  Filter,
} from 'lucide-react';
import {
  getAdminStats,
  getAdminVisits,
  getVisitDetails,
  exportVisitsCSV,
} from '../services/api';
import { convertToPersianNumbers } from '../utils/helpers';

interface Stats {
  totalVisits: number;
  uniqueVisitors: number;
  totalYesClicks: number;
  totalNoClicks: number;
  completedQuestionnaires: number;
  dateSubmissions: number;
}

interface Visit {
  id: number;
  session_id: string;
  visitor_id: string;
  visitor_name: string;
  started_at: string;
  completed_at: string | null;
  status: string;
  yes_clicks?: number;
  no_clicks?: number;
  selected_date?: string;
  selected_time?: string;
}

const AdminDashboard = () => {
  const [stats, setStats] = useState<Stats | null>(null);
  const [visits, setVisits] = useState<Visit[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [selectedVisit, setSelectedVisit] = useState<any>(null);
  const [showDetails, setShowDetails] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [statsData, visitsData] = await Promise.all([
        getAdminStats(),
        getAdminVisits(),
      ]);
      setStats(statsData);
      setVisits(visitsData);
    } catch (error) {
      console.error('Failed to load admin data:', error);
      alert('خطا در بارگذاری اطلاعات');
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = async (sessionId: string) => {
    try {
      const details = await getVisitDetails(sessionId);
      setSelectedVisit(details);
      setShowDetails(true);
    } catch (error) {
      console.error('Failed to load visit details:', error);
      alert('خطا در بارگذاری جزئیات');
    }
  };

  const handleExportCSV = async () => {
    try {
      const csv = await exportVisitsCSV();
      const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.download = `pink-romance-report-${new Date().toISOString().split('T')[0]}.csv`;
      link.click();
    } catch (error) {
      console.error('Failed to export CSV:', error);
      alert('خطا در دانلود گزارش');
    }
  };

  // Filter visits
  const filteredVisits = visits.filter((visit) => {
    const matchesSearch =
      visit.visitor_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      visit.visitor_id.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || visit.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  // Pagination
  const totalPages = Math.ceil(filteredVisits.length / itemsPerPage);
  const paginatedVisits = filteredVisits.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="text-6xl"
        >
          💗
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-pink-600 mb-2 flex items-center gap-3">
            <Heart fill="currentColor" />
            پنل مدیریت Pink Romance
          </h1>
          <p className="text-pink-500">گزارش کامل بازدیدها و تعاملات</p>
        </motion.div>

        {/* Stats Cards */}
        {stats && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
            <StatCard
              icon={<Users />}
              title="کل بازدیدها"
              value={stats.totalVisits}
              color="pink"
            />
            <StatCard
              icon={<TrendingUp />}
              title="بازدیدکنندگان یکتا"
              value={stats.uniqueVisitors}
              color="lavender"
            />
            <StatCard
              icon={<Heart />}
              title="کلیک‌های بله"
              value={stats.totalYesClicks}
              color="pink"
            />
            <StatCard
              icon={<X />}
              title="کلیک‌های خیر"
              value={stats.totalNoClicks}
              color="gray"
            />
            <StatCard
              icon={<TrendingUp />}
              title="پرسشنامه‌های کامل"
              value={stats.completedQuestionnaires}
              color="lavender"
            />
            <StatCard
              icon={<Calendar />}
              title="قرارهای ثبت‌شده"
              value={stats.dateSubmissions}
              color="pink"
            />
          </div>
        )}

        {/* Filters and Search */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass rounded-2xl p-6 mb-6"
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="flex-1 relative">
              <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-pink-400" size={20} />
              <input
                type="text"
                placeholder="جستجو بر اساس نام یا شناسه..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pr-10 pl-4 py-3 rounded-xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none"
              />
            </div>

            {/* Status Filter */}
            <div className="flex items-center gap-2">
              <Filter className="text-pink-400" size={20} />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="px-4 py-3 rounded-xl border-2 border-pink-200 focus:border-pink-400 focus:outline-none"
              >
                <option value="all">همه</option>
                <option value="completed">تکمیل‌شده</option>
                <option value="in_progress">در حال انجام</option>
              </select>
            </div>

            {/* Export Button */}
            <button
              onClick={handleExportCSV}
              className="px-6 py-3 bg-gradient-to-r from-pink-400 to-pink-500 text-white rounded-xl font-semibold flex items-center gap-2 hover:shadow-lg transition-shadow"
            >
              <Download size={20} />
              <span>دانلود CSV</span>
            </button>
          </div>
        </motion.div>

        {/* Visits Table */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="glass rounded-2xl overflow-hidden"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-pink-100">
                <tr>
                  <th className="px-6 py-4 text-right text-pink-700 font-semibold">شناسه</th>
                  <th className="px-6 py-4 text-right text-pink-700 font-semibold">نام</th>
                  <th className="px-6 py-4 text-right text-pink-700 font-semibold">تاریخ</th>
                  <th className="px-6 py-4 text-right text-pink-700 font-semibold">وضعیت</th>
                  <th className="px-6 py-4 text-right text-pink-700 font-semibold">بله/خیر</th>
                  <th className="px-6 py-4 text-right text-pink-700 font-semibold">قرار</th>
                  <th className="px-6 py-4 text-right text-pink-700 font-semibold">عملیات</th>
                </tr>
              </thead>
              <tbody>
                {paginatedVisits.map((visit, index) => (
                  <motion.tr
                    key={visit.session_id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-t border-pink-100 hover:bg-pink-50/50 transition-colors"
                  >
                    <td className="px-6 py-4 text-pink-600">{visit.visitor_id}</td>
                    <td className="px-6 py-4 text-pink-600 font-semibold">{visit.visitor_name}</td>
                    <td className="px-6 py-4 text-pink-500 text-sm">
                      {new Date(visit.started_at).toLocaleString('fa-IR')}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-semibold ${
                          visit.status === 'completed'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-yellow-100 text-yellow-700'
                        }`}
                      >
                        {visit.status === 'completed' ? 'تکمیل‌شده' : 'در حال انجام'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-pink-600">
                      <span className="text-green-600">{visit.yes_clicks || 0}</span>
                      {' / '}
                      <span className="text-gray-600">{visit.no_clicks || 0}</span>
                    </td>
                    <td className="px-6 py-4 text-pink-500 text-sm">
                      {visit.selected_date && visit.selected_time ? (
                        <div>
                          <div>{visit.selected_date}</div>
                          <div className="text-xs">{visit.selected_time}</div>
                        </div>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="px-6 py-4">
                      <button
                        onClick={() => handleViewDetails(visit.session_id)}
                        className="text-pink-500 hover:text-pink-600 transition-colors"
                      >
                        <Eye size={20} />
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center items-center gap-2 p-4 border-t border-pink-100">
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={`w-10 h-10 rounded-lg font-semibold transition-colors ${
                    currentPage === page
                      ? 'bg-pink-500 text-white'
                      : 'bg-pink-100 text-pink-600 hover:bg-pink-200'
                  }`}
                >
                  {convertToPersianNumbers(page)}
                </button>
              ))}
            </div>
          )}
        </motion.div>

        {/* Visit Details Modal */}
        <AnimatePresence>
          {showDetails && selectedVisit && (
            <VisitDetailsModal
              visit={selectedVisit}
              onClose={() => setShowDetails(false)}
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// Stat Card Component
const StatCard = ({ icon, title, value, color }: any) => (
  <motion.div
    whileHover={{ scale: 1.02 }}
    className="glass rounded-2xl p-6"
  >
    <div className={`text-${color}-500 mb-3`}>{icon}</div>
    <p className="text-pink-500 text-sm mb-1">{title}</p>
    <p className="text-3xl font-bold text-pink-600">
      {convertToPersianNumbers(value)}
    </p>
  </motion.div>
);

// Visit Details Modal Component
const VisitDetailsModal = ({ visit, onClose }: any) => (
  <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
    onClick={onClose}
  >
    <motion.div
      initial={{ scale: 0.9, y: 20 }}
      animate={{ scale: 1, y: 0 }}
      exit={{ scale: 0.9, y: 20 }}
      onClick={(e) => e.stopPropagation()}
      className="glass rounded-3xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto"
    >
      <div className="flex justify-between items-start mb-6">
        <h2 className="text-2xl font-bold text-pink-600">جزئیات بازدید</h2>
        <button
          onClick={onClose}
          className="text-pink-400 hover:text-pink-600 transition-colors"
        >
          <X size={24} />
        </button>
      </div>

      <div className="space-y-4">
        <DetailRow label="شناسه بازدیدکننده" value={visit.visitor_id} />
        <DetailRow label="نام" value={visit.visitor_name} />
        <DetailRow label="شناسه نشست" value={visit.session_id} />
        <DetailRow
          label="زمان شروع"
          value={new Date(visit.started_at).toLocaleString('fa-IR')}
        />
        {visit.completed_at && (
          <DetailRow
            label="زمان اتمام"
            value={new Date(visit.completed_at).toLocaleString('fa-IR')}
          />
        )}
        <DetailRow label="وضعیت" value={visit.status === 'completed' ? 'تکمیل‌شده' : 'در حال انجام'} />

        {visit.answers && visit.answers.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-pink-600 mb-3">پاسخ‌ها:</h3>
            {visit.answers.map((answer: any, index: number) => (
              <div key={index} className="bg-pink-50 rounded-xl p-4 mb-3">
                <p className="text-pink-600 font-semibold mb-1">
                  سوال {convertToPersianNumbers(answer.question_number)}
                </p>
                <p className="text-pink-500 text-sm mb-2">{answer.question_text}</p>
                <p className="text-pink-700 font-bold">
                  پاسخ: {answer.answer === 'yes' ? 'بله 💗' : 'خیر'}
                </p>
              </div>
            ))}
          </div>
        )}

        {visit.selected_date && (
          <div className="mt-6 bg-gradient-to-r from-pink-100 to-lavender-100 rounded-2xl p-4">
            <h3 className="text-lg font-semibold text-pink-600 mb-3">قرار ثبت‌شده:</h3>
            <DetailRow label="تاریخ" value={visit.selected_date} />
            <DetailRow label="ساعت" value={visit.selected_time} />
          </div>
        )}

        {visit.events && visit.events.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold text-pink-600 mb-3">
              تایم‌لاین رویدادها ({convertToPersianNumbers(visit.events.length)} رویداد):
            </h3>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {visit.events.map((event: any, index: number) => (
                <div key={index} className="text-sm text-pink-500 border-r-2 border-pink-300 pr-3">
                  <span className="font-semibold">{event.event_type}</span>
                  {' - '}
                  <span className="text-xs">{new Date(event.created_at).toLocaleTimeString('fa-IR')}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </motion.div>
  </motion.div>
);

const DetailRow = ({ label, value }: { label: string; value: string }) => (
  <div className="flex justify-between items-center border-b border-pink-100 pb-2">
    <span className="text-pink-500">{label}:</span>
    <span className="text-pink-700 font-semibold">{value}</span>
  </div>
);

export default AdminDashboard;
