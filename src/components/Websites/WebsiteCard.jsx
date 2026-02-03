import { Link } from 'react-router-dom';
import { Globe, ExternalLink, MoreVertical, Pencil, Trash2, FileText } from 'lucide-react';
import { useState } from 'react';
import { formatDate } from '../../utils/dateUtils';

const WebsiteCard = ({ website, onEdit, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false);

  const applicationCount = website.applications?.length || 0;
  const approvedCount = website.applications?.filter(
    (app) => app.status === 'approved'
  ).length || 0;

  return (
    <div className="bg-slate-900 rounded-lg border border-slate-800 p-5 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-950/30">
            <Globe className="h-5 w-5 text-blue-400" />
          </div>
          <div>
            <Link
              to={`/websites/${website.id}`}
              className="font-semibold text-white hover:text-blue-400 transition-colors"
            >
              {website.websiteName}
            </Link>
            <a
              href={website.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-sm text-slate-400 hover:text-blue-400 transition-colors"
            >
              {website.websiteUrl}
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </div>

        <div className="relative">
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="p-1 rounded-md hover:bg-slate-800 text-slate-400 hover:text-white transition-colors"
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
                      onEdit(website);
                      setShowMenu(false);
                    }}
                    className="flex w-full items-center gap-2 px-4 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white transition-colors"
                  >
                    <Pencil className="h-4 w-4" />
                    Edit
                  </button>
                  <button
                    onClick={() => {
                      onDelete(website);
                      setShowMenu(false);
                    }}
                    className="flex w-full items-center gap-2 px-4 py-2 text-sm text-red-500 hover:bg-slate-800 transition-colors"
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

      <div className="mt-4 flex items-center gap-4 text-sm">
        <div className="flex items-center gap-1.5 text-slate-400">
          <FileText className="h-4 w-4" />
          <span>{applicationCount} Applications</span>
        </div>
        {applicationCount > 0 && (
          <div className="text-emerald-400">
            {approvedCount} Approved
          </div>
        )}
      </div>

      <div className="mt-3 text-xs text-slate-500">
        Added {formatDate(website.createdAt)}
      </div>
    </div>
  );
};

export default WebsiteCard;
