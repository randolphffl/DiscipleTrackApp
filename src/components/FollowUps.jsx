import { useState } from 'react';
import { Calendar, Check, Trash2, ExternalLink, Download, Clock, AlertCircle } from 'lucide-react';
import { format, isPast, isToday, isTomorrow, isThisWeek } from 'date-fns';
import { generateGoogleCalendarUrl, downloadIcsFile } from '../utils/calendar';

function FollowUps({ followUps, people, onToggleComplete, onDelete }) {
  const [filter, setFilter] = useState('upcoming');

  const getPersonName = (personId) => {
    const person = people.find(p => p.id === personId);
    return person ? person.name : 'Unknown';
  };

  const sortedFollowUps = [...followUps].sort((a, b) => 
    new Date(a.date) - new Date(b.date)
  );

  const filteredFollowUps = sortedFollowUps.filter(fu => {
    const date = new Date(fu.date);
    if (filter === 'upcoming') return !fu.completed && !isPast(date);
    if (filter === 'past') return isPast(date) && !fu.completed;
    if (filter === 'completed') return fu.completed;
    return true;
  });

  const getDateLabel = (dateString) => {
    const date = new Date(dateString);
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    if (isThisWeek(date)) return format(date, 'EEEE');
    return format(date, 'MMM d, yyyy');
  };

  const isOverdue = (dateString, completed) => {
    return !completed && isPast(new Date(dateString)) && !isToday(new Date(dateString));
  };

  const isUpcomingSoon = (dateString) => {
    const date = new Date(dateString);
    return isToday(date) || isTomorrow(date);
  };

  const handleAddToGoogleCalendar = (followUp) => {
    const person = people.find(p => p.id === followUp.personId);
    const title = `${followUp.title} - ${person?.name || 'Unknown'}`;
    const description = followUp.notes || `Follow-up with ${person?.name || 'Unknown'}`;
    const url = generateGoogleCalendarUrl(title, description, followUp.date);
    window.open(url, '_blank');
  };

  const handleDownloadIcs = (followUp) => {
    const person = people.find(p => p.id === followUp.personId);
    const title = `${followUp.title} - ${person?.name || 'Unknown'}`;
    const description = followUp.notes || `Follow-up with ${person?.name || 'Unknown'}`;
    downloadIcsFile(title, description, followUp.date);
  };

  return (
    <div className="space-y-6">
      {/* Header with Filters */}
      <div className="card">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <h2 className="text-xl font-bold text-gray-900">Follow-ups</h2>
          <div className="flex gap-2">
            <button
              onClick={() => setFilter('upcoming')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                filter === 'upcoming'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Upcoming
            </button>
            <button
              onClick={() => setFilter('past')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                filter === 'past'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Past
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                filter === 'completed'
                  ? 'bg-primary-600 text-white'
                  : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              Completed
            </button>
          </div>
        </div>
      </div>

      {/* Follow-ups List */}
      {filteredFollowUps.length === 0 ? (
        <div className="card text-center py-12">
          <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
          <p className="text-gray-500">No follow-ups found.</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredFollowUps.map((followUp) => {
            const overdue = isOverdue(followUp.date, followUp.completed);
            const upcoming = isUpcomingSoon(followUp.date);
            
            return (
              <div
                key={followUp.id}
                className={`card ${
                  overdue ? 'border-l-4 border-red-500' : 
                  upcoming && !followUp.completed ? 'border-l-4 border-yellow-500' : ''
                } ${followUp.completed ? 'opacity-60' : ''}`}
              >
                <div className="flex items-start gap-4">
                  {/* Checkbox */}
                  <button
                    onClick={() => onToggleComplete(followUp.id)}
                    className={`mt-1 flex-shrink-0 w-6 h-6 rounded border-2 flex items-center justify-center transition-colors ${
                      followUp.completed
                        ? 'bg-green-500 border-green-500'
                        : 'border-gray-300 hover:border-primary-500'
                    }`}
                  >
                    {followUp.completed && <Check className="w-4 h-4 text-white" />}
                  </button>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex-1">
                        <h3 className={`font-semibold text-gray-900 ${followUp.completed ? 'line-through' : ''}`}>
                          {followUp.title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          with {getPersonName(followUp.personId)}
                        </p>
                      </div>
                      
                      {/* Date Badge */}
                      <div className="flex items-center gap-2">
                        {overdue && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-red-100 text-red-800">
                            <AlertCircle className="w-3 h-3" />
                            Overdue
                          </span>
                        )}
                        {upcoming && !followUp.completed && !overdue && (
                          <span className="inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                            <Clock className="w-3 h-3" />
                            {getDateLabel(followUp.date)}
                          </span>
                        )}
                        {!upcoming && !overdue && (
                          <span className="text-sm text-gray-600">
                            {getDateLabel(followUp.date)}
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Time */}
                    <p className="text-sm text-gray-500 mt-1">
                      {format(new Date(followUp.date), 'h:mm a')}
                    </p>

                    {/* Notes */}
                    {followUp.notes && (
                      <p className="text-sm text-gray-600 mt-2">
                        {followUp.notes}
                      </p>
                    )}

                    {/* Actions */}
                    {!followUp.completed && (
                      <div className="flex flex-wrap gap-2 mt-3">
                        <button
                          onClick={() => handleAddToGoogleCalendar(followUp)}
                          className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium text-primary-700 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
                        >
                          <ExternalLink className="w-3 h-3" />
                          Google Calendar
                        </button>
                        <button
                          onClick={() => handleDownloadIcs(followUp)}
                          className="inline-flex items-center gap-1 px-3 py-1 text-xs font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition-colors"
                        >
                          <Download className="w-3 h-3" />
                          Download .ics
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Delete Button */}
                  <button
                    onClick={() => onDelete(followUp.id)}
                    className="flex-shrink-0 p-2 text-gray-400 hover:text-red-600 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default FollowUps;
