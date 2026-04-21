import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

function Reports() {
  const [filter, setFilter] = useState('all');
  const [allData, setAllData] = useState([]); // Store all data here
  const [loading, setLoading] = useState(false);

  // Load all data once on mount
  useEffect(() => {
    loadAllReports();
  }, []);

  const loadAllReports = async () => {
    setLoading(true);
    try {
      const result = await api.getAllReports();
      const safeData = Array.isArray(result) ? result : (result?.data || []);
      setAllData(safeData);
    } catch (err) {
      console.error('Failed to load report:', err);
      setAllData([]);
    } finally {
      setLoading(false);
    }
  };

  // Safely get marks with fallback to 0
  const getMarks = (item) => {
    const marks = item?.ObtainedMarks ?? item?.obtainedMarks_20 ?? 0;
    return parseInt(marks) || 0;
  };

  // Filter data based on selected filter
  const getFilteredData = () => {
    if (filter === 'all') return allData;
    if (filter === 'pass') return allData.filter(d => getMarks(d) >= 12);
    if (filter === 'fail') return allData.filter(d => getMarks(d) < 12);
    return allData;
  };

  const data = getFilteredData();
  const passedCount = allData.filter(d => getMarks(d) >= 12).length;
  const failedCount = allData.filter(d => getMarks(d) < 12).length;

  // Button styles
  const getButtonClass = (btnKey, btnColor) => {
    const baseClass = "px-4 py-2 rounded-lg font-medium shadow-md transition-all ";

    if (filter === btnKey) {
      if (btnColor === 'blue') return baseClass + "bg-blue-600 text-white ring-2 ring-blue-300 ring-offset-2";
      if (btnColor === 'green') return baseClass + "bg-green-600 text-white ring-2 ring-green-300 ring-offset-2";
      if (btnColor === 'red') return baseClass + "bg-red-600 text-white ring-2 ring-red-300 ring-offset-2";
    } else {
      if (btnColor === 'blue') return baseClass + "bg-blue-100/90 text-blue-700 hover:bg-blue-200";
      if (btnColor === 'green') return baseClass + "bg-green-100/90 text-green-700 hover:bg-green-200";
      if (btnColor === 'red') return baseClass + "bg-red-100/90 text-red-700 hover:bg-red-200";
    }
    return baseClass;
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center bg-no-repeat bg-fixed"
      style={{
        backgroundImage: `url('/istockphoto-462551215-2048x2048.jpg')`
      }}
    >
      <div className="min-h-screen bg-black/40 p-6">
        <div className="max-w-7xl mx-auto space-y-6">

          <h2 className="text-2xl font-bold text-white drop-shadow-lg">
            Exam Results Report
          </h2>

          {/* Summary Cards - Always show totals from allData */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-lg">
              <h3 className="text-gray-500 text-sm">Total Results</h3>
              <p className="text-2xl font-bold text-gray-900">{allData.length}</p>
            </div>
            <div className="bg-green-50/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-green-200">
              <h3 className="text-green-700 text-sm">Passed (≥12)</h3>
              <p className="text-2xl font-bold text-green-700">{passedCount}</p>
            </div>
            <div className="bg-red-50/95 backdrop-blur-md p-4 rounded-xl shadow-lg border border-red-200">
              <h3 className="text-red-700 text-sm">Failed (&lt;12)</h3>
              <p className="text-2xl font-bold text-red-700">{failedCount}</p>
            </div>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={getButtonClass('all', 'blue')}
            >
              All Results
            </button>
            <button
              onClick={() => setFilter('pass')}
              className={getButtonClass('pass', 'green')}
            >
              Passed Only
            </button>
            <button
              onClick={() => setFilter('fail')}
              className={getButtonClass('fail', 'red')}
            >
              Failed Only
            </button>
          </div>

          {/* Report Table - Shows filtered data */}
          <div className="bg-white/95 backdrop-blur-md rounded-xl shadow-lg overflow-hidden">
            {loading ? (
              <div className="p-8 text-center text-gray-500">
                <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900 mb-2"></div>
                <p>Loading...</p>
              </div>
            ) : data.length === 0 ? (
              <div className="p-8 text-center text-gray-500">
                <p className="text-lg mb-2">No results found</p>
                <p className="text-sm text-gray-400">
                  {filter === 'pass' ? 'No passing candidates yet.' :
                    filter === 'fail' ? 'No failing candidates yet.' :
                      'No data available.'}
                </p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-600px">
                  <thead className="bg-gray-50/90">
                    <tr>
                      <th className="text-left p-3 text-sm font-semibold text-gray-700">Candidate</th>
                      <th className="text-left p-3 text-sm font-semibold text-gray-700">National ID</th>
                      <th className="text-left p-3 text-sm font-semibold text-gray-700">Category</th>
                      <th className="text-center p-3 text-sm font-semibold text-gray-700">Marks</th>
                      <th className="text-center p-3 text-sm font-semibold text-gray-700">Decision</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((d, idx) => {
                      const marks = getMarks(d);
                      const isPass = marks >= 12;

                      return (
                        <tr key={idx} className="border-t border-gray-100 hover:bg-gray-50/50">
                          <td className="p-3 text-sm">{d.FirstName} {d.LastName}</td>
                          <td className="p-3 text-sm font-mono text-gray-600">{d.CandidateNationalId}</td>
                          <td className="p-3 text-sm">Category {d.LicenseExamCategory}</td>
                          <td className="p-3 text-center">
                            <span className="font-bold text-gray-900">{marks}</span>
                            <span className="text-gray-500">/20</span>
                          </td>
                          <td className="p-3 text-center">
                            <span className={`inline-flex px-3 py-1 rounded-full text-xs font-bold ${isPass
                              ? 'bg-green-100 text-green-700'
                              : 'bg-red-100 text-red-700'
                              }`}>
                              {isPass ? 'PASS' : 'FAIL'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Reports;