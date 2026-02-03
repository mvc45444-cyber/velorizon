import { ExternalLink, MoreVertical, Pencil, Trash2, Eye, Bell } from 'lucide-react';
import { useState } from 'react';
import { formatDate, isOverdue } from '../../utils/dateUtils';
import StatusBadge from './StatusBadge';

const ApplicationCard = ({ application, onView, onEdit, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false);

  const hasFollowUp = application.followUpDate && application.followUpReminder;
  const isFollowUpOverdue = hasFollowUp && isOverdue(application.followUpDate);

  return (
    <div className="bg-slate-900 rounded-lg border border-slate-800 p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-white">{application.platformName}</h3>
            {application.platformUrl && (
              <a
                href={application.platformUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-slate-500 hover:text-cyan-400"
              >
                <ExternalLink className="h-4 w-4" />
              </a>
            )}
          </div>
          <div className="flex items-center gap-3 mt-2">
            <StatusBadge status={application.status} />
            <span className="text-sm text-slate-500">
              Applied {formatDate(application.dateApplied)}
            </span>
          </div>
        </div>

        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <MoreVertical className="h-5 w-5" />
          </button>

          {showMenu && (
            <>
              <div
                className="fixed inset-0 z-10"
                onClick={() => setShowMenu(false)}
              />
              <div className="absolute right-0 z-20 mt-1 w-36 rounded-md bg-slate-900 shadow-xl ring-1 ring-white/10 border border-slate-800">
                <div className="py-1">
                  <button
                    onClick={() => {
                      onView(application);
                      setShowMenu(false);
                    }}
                    className="flex w-full items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white"
                  >
                    <Eye className="h-4 w-4" />
                    View Details
                  </button>
                  <button
                    onClick={() => {
                      onEdit(application);
                      setShowMenu(false);
                    }}
                    className="flex w-full items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white"
                  >
                    <Pencil className="h-4 w-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      onDelete(application);
                      setShowMenu(false);
                    }}
                    className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-slate-800"
                  >
                    <Trash2 className="h-4 w-4" />
                    Delete
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Quick Info */}
      <div className="mt-3 grid grid-cols-2 gap-2 text-sm">
        {application.commissionRate && (
          <div className="text-slate-400">
            <span className="text-slate-500">Commission:</span> {application.commissionRate}
          </div>
        )}
        {application.cookieDuration && (
          <div className="text-slate-400">
            <span className="text-slate-500">Cookie:</span> {application.cookieDuration}
          </div>
        )}
      </div>

      {/* Follow-up indicator */}
      {hasFollowUp && (
        <div
          className={`mt-3 flex items-center gap-2 text-sm ${isFollowUpOverdue ? 'text-red-500' : 'text-cyan-400'
            }`}
        >
          <Bell className="h-4 w-4" />
          <span>
            Follow-up: {formatDate(application.followUpDate)}
            {isFollowUpOverdue && ' (Overdue)'}
          </span>
        </div>
      )}

      {/* Notes preview */}
      {application.notes && (
        <div className="mt-3 text-sm text-slate-500 truncate">
          {application.notes}
        </div>
      )}
    </div>
  );
};

export default ApplicationCard;
