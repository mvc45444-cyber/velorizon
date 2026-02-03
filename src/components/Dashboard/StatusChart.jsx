import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';

const COLORS = {
  pending: '#EAB308',
  under_review: '#1a237e',
  approved: '#22C55E',
  rejected: '#EF4444',
};

const LABELS = {
  pending: 'Pending',
  under_review: 'Under Review',
  approved: 'Approved',
  rejected: 'Rejected',
};

const StatusChart = ({ stats }) => {
  const data = [
    { name: LABELS.pending, value: stats.pending, color: COLORS.pending },
    { name: LABELS.under_review, value: stats.underReview, color: COLORS.under_review },
    { name: LABELS.approved, value: stats.approved, color: COLORS.approved },
    { name: LABELS.rejected, value: stats.rejected, color: COLORS.rejected },
  ].filter((item) => item.value > 0);

  if (data.length === 0) {
    return (
      <div className="bg-slate-900 rounded-lg border border-slate-800 p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Status Distribution</h3>
        <div className="flex items-center justify-center h-64 text-slate-500">
          No data to display
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-900 rounded-lg border border-slate-800 p-6">
      <h3 className="text-lg font-semibold text-white mb-4">Status Distribution</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value, name) => [value, name]}
              contentStyle={{
                backgroundColor: '#0f172a',
                borderRadius: '8px',
                border: '1px solid #1e293b',
                color: '#e2e8f0',
              }}
            />
            <Legend
              verticalAlign="bottom"
              height={36}
              formatter={(value) => (
                <span className="text-sm text-gray-600">{value}</span>
              )}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default StatusChart;
