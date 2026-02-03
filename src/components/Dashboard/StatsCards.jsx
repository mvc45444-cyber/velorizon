import { FileText, CheckCircle, Clock, XCircle, TrendingUp } from 'lucide-react';

const StatsCards = ({ stats }) => {
  const cards = [
    {
      title: 'Total Applications',
      value: stats.total,
      icon: FileText,
      color: 'blue',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-800',
    },
    {
      title: 'Approved',
      value: stats.approved,
      icon: CheckCircle,
      color: 'green',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
    },
    {
      title: 'Pending',
      value: stats.pending,
      icon: Clock,
      color: 'yellow',
      bgColor: 'bg-yellow-50',
      iconColor: 'text-yellow-600',
    },
    {
      title: 'Rejected',
      value: stats.rejected,
      icon: XCircle,
      color: 'red',
      bgColor: 'bg-red-50',
      iconColor: 'text-red-600',
    },
    {
      title: 'Approval Rate',
      value: `${stats.approvalRate}%`,
      icon: TrendingUp,
      color: 'purple',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
    },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-slate-900 rounded-lg border border-slate-800 p-5"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-slate-400">{card.title}</p>
              <p className="text-2xl font-bold text-white mt-1">{card.value}</p>
            </div>
            <div className={`rounded-lg p-3 ${card.bgColor.replace('50', '950/30')}`}>
              <card.icon className={`h-6 w-6 ${card.iconColor.replace('800', '400').replace('600', '400')}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;
