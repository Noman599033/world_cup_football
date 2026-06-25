import React from 'react';

const Standings = ({ standings }: any) => {
  if (!standings || !Array.isArray(standings)) return null;

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {standings.map((group: any) => (
        <div key={group.group} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="bg-primary text-white py-3 px-4 font-bold text-lg">
            {group.group.replace('_', ' ')}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="text-xs text-slate-500 bg-slate-50 uppercase border-b border-slate-200">
                <tr>
                  <th className="px-4 py-3">#</th>
                  <th className="px-4 py-3">Team</th>
                  <th className="px-2 py-3 text-center" title="Played">P</th>
                  <th className="px-2 py-3 text-center" title="Goal Difference">GD</th>
                  <th className="px-3 py-3 text-center font-bold">Pts</th>
                </tr>
              </thead>
              <tbody>
                {group.table.map((row: any, index: number) => {
                  let rowClass = '';

                  if (index < 2) {
                    // Top 2 qualify
                    rowClass = 'bg-green-100';
                  } else if (index === 2) {
                    // Playoff/Pending
                    rowClass = 'bg-yellow-100';
                  } else {
                    // Eliminated
                    rowClass = 'bg-red-100';
                  }

                  return (
                    <tr
                      key={row.team.id}
                      className={`border-b last:border-0 hover:bg-slate-50 ${rowClass}`}
                    >
                      <td className="px-4 py-3 font-medium text-slate-600">
                        {row.position}
                      </td>

                      <td className="px-4 py-3">
                        <div className="flex items-center">
                          <img
                            src={row.team.crest}
                            alt={row.team.name}
                            className="w-6 h-6 mr-2 object-contain"
                          />
                          <span
                            className="font-semibold truncate max-w-[100px]"
                            title={row.team.name}
                          >
                            {row.team.tla || row.team.name}
                          </span>
                        </div>
                      </td>

                      <td className="px-2 py-3 text-center">
                        {row.playedGames}
                      </td>

                      <td className="px-2 py-3 text-center">
                        {row.goalDifference > 0 ? '+' : ''}
                        {row.goalDifference}
                      </td>

                      <td className="px-3 py-3 text-center font-bold text-slate-900">
                        {row.points}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
};
export default Standings;
