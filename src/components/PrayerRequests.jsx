import { useState } from 'react';
import { Heart, Check, Trash2, Filter } from 'lucide-react';
import { format } from 'date-fns';

function PrayerRequests({ prayerRequests, people, onToggleAnswered, onDelete }) {
  const [filter, setFilter] = useState('active');

  const getPersonName = (personId) => {
    const person = people.find(p => p.id === personId);
    return person ? person.name : 'Unknown';
  };

  const sortedRequests = [...prayerRequests].sort((a, b) => 
    new Date(b.createdAt) - new Date(a.createdAt)
  );

  const filteredRequests = sortedRequests.filter(pr => {
    if (filter === 'active') return !pr.answered;
    if (filter === 'answered') return pr.answered;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header with Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-xl font-bold text-gray-900">Prayer Requests</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('active')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                filter === 'active'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Active
            </button>
            <button
              onClick={() => setFilter('answered')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                filter === 'answered'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Answered
            </button>
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                filter === 'all'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              All
            </button>
          </div>
        </div>
      </div>

      {/* Prayer Requests List */}
      {filteredRequests.length === 0 ? (
        <div className="card text-center py-12">
          <Heart className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-500">No prayer requests found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredRequests.map((request) => (
            <div
              key={request.id}
              className={`card ${request.answered ? 'bg-green-50 border-l-4 border-green-500' : ''}`}
            >
              <div className="flex items-start gap-4">
                {/* Checkbox */}
                <button
                  onClick={() => onToggleAnswered(request.id)}
                  className={`mt-1 flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                    request.answered
                      ? 'bg-green-500 border-green-500'
                      : 'border-gray-300 hover:border-primary-500'
                  }`}
                  title={request.answered ? 'Mark as unanswered' : 'Mark as answered'}
                >
                  {request.answered && <Check className="w-4 h-4 text-white" />}
                </button>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">
                        {getPersonName(request.personId)}
                      </h3>
                      <p className="text-xs text-gray-500">
                        {format(new Date(request.createdAt), 'MMM d, yyyy')}
                      </p>
                    </div>
                    {request.answered && (
                      <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <Check className="w-3 h-3" />
                        Answered
                      </span>
                    )}
                  </div>

                  <p className={`text-gray-700 ${request.answered ? 'line-through' : ''}`}>
                    {request.request}
                  </p>
                </div>

                {/* Delete Button */}
                <button
                  onClick={() => onDelete(request.id)}
                  className="flex-shrink-0 p-2 text-gray-400 hover:text-red-600 transition-colors"
                  title="Delete"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Stats */}
      <div className="card bg-gradient-to-r from-primary-50 to-purple-50">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-gray-600">Total Prayer Requests</p>
            <p className="text-2xl font-bold text-gray-900">{prayerRequests.length}</p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Answered</p>
            <p className="text-2xl font-bold text-green-600">
              {prayerRequests.filter(pr => pr.answered).length}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-600">Active</p>
            <p className="text-2xl font-bold text-primary-600">
              {prayerRequests.filter(pr => !pr.answered).length}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PrayerRequests;
