import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { formatRelativeDate } from '../../utils/dateUtils';
import StatusBadge from '../Applications/StatusBadge';

const RecentApplications = ({ applications }) => {
  const recentApps = [...applications]
    .sort((a, b) => new Date(b.dateApplied) - new Date(a.dateApplied))
    .slice(0, 5);

  return (
    <div className="bg-slate-900 rounded-lg border border-slate-800 p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-white">Recent Applications</h3>
        <Link
          to="/websites"
          className="text-sm text-blue-400 hover:text-blue-300 flex items-center gap-1"
        >
          View all
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>

      {recentApps.length === 0 ? (
        <div className="text-center py-8 text-slate-500">
          No applications yet
        </div>
      ) : (
        <div className="space-y-3">
          {recentApps.map((app) => (
            <Link
              key={app.id}
              to={`/websites/${app.websiteId}`}
              className="flex items-center justify-between p-3 rounded-lg hover:bg-slate-800 transition-colors"
            >
              <div>
                <div className="font-medium text-white">{app.platformName}</div>
                <div className="text-sm text-slate-400">{app.websiteName}</div>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={app.status} />
                <span className="text-xs text-slate-500">
                  {formatRelativeDate(app.dateApplied)}
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default RecentApplications;
