import { Users, Heart, Calendar, TrendingUp, Clock, AlertCircle } from 'lucide-react';
import { isPast, isToday, isTomorrow, isThisWeek, format } from 'date-fns';
import { STATUSES, getStatusLabel } from '../utils/constants';
import VerseOfTheDay from './VerseOfTheDay';

function Dashboard({ people, prayerRequests, followUps }) {
  // Calculate statistics
  const totalPeople = people.length;
  const totalPrayers = prayerRequests.length;
  const answeredPrayers = prayerRequests.filter(pr => pr.answered).length;
  const activePrayers = totalPrayers - answeredPrayers;

  const upcomingFollowUps = followUps.filter(fu => 
    !fu.completed && !isPast(new Date(fu.date))
  ).length;

  const overdueFollowUps = followUps.filter(fu => 
    !fu.completed && isPast(new Date(fu.date)) && !isToday(new Date(fu.date))
  ).length;

  // Status breakdown
  const statusBreakdown = STATUSES.map(status => ({
    ...status,
    count: people.filter(p => p.status === status.value).length,
  }));

  // Get next follow-ups
  const nextFollowUps = followUps
    .filter(fu => !fu.completed && !isPast(new Date(fu.date)))
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 5);

  const getPersonName = (personId) => {
    const person = people.find(p => p.id === personId);
    return person ? person.name : 'Unknown';
  };

  const getDateLabel = (dateString) => {
    const date = new Date(dateString);
    if (isToday(date)) return 'Today';
    if (isTomorrow(date)) return 'Tomorrow';
    if (isThisWeek(date)) return format(date, 'EEEE');
    return format(date, 'MMM d');
  };

  // Recent additions
  const recentPeople = [...people]
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  return (
    <div className="space-y-6">
      {/* Verse of the Day */}
      <VerseOfTheDay />

      {/* Stats Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        {/* Total People */}
        <div className="card bg-gradient-to-br from-primary-500 to-primary-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-primary-100 text-sm font-medium">Total People</p>
              <p className="text-3xl font-bold mt-1">{totalPeople}</p>
            </div>
            <div className="bg-white bg-opacity-20 p-3 rounded-lg">
              <Users className="w-8 h-8" />
            </div>
          </div>
        </div>

        {/* Prayer Requests */}
        <div className="card bg-gradient-to-br from-purple-500 to-purple-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 text-sm font-medium">Prayer Requests</p>
              <p className="text-3xl font-bold mt-1">{activePrayers}</p>
              <p className="text-purple-100 text-xs mt-1">{answeredPrayers} answered</p>
            </div>
            <div className="bg-white bg-opacity-20 p-3 rounded-lg">
              <Heart className="w-8 h-8" />
            </div>
          </div>
        </div>

        {/* Upcoming Follow-ups */}
        <div className="card bg-gradient-to-br from-blue-500 to-blue-600 text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Upcoming Follow-ups</p>
              <p className="text-3xl font-bold mt-1">{upcomingFollowUps}</p>
            </div>
            <div className="bg-white bg-opacity-20 p-3 rounded-lg">
              <Calendar className="w-8 h-8" />
            </div>
          </div>
        </div>

        {/* Overdue Follow-ups */}
        <div className={`card ${
          overdueFollowUps > 0 
            ? 'bg-gradient-to-br from-red-500 to-red-600 text-white' 
            : 'bg-gradient-to-br from-green-500 to-green-600 text-white'
        }`}>
          <div className="flex items-center justify-between">
            <div>
              <p className={`text-sm font-medium ${overdueFollowUps > 0 ? 'text-red-100' : 'text-green-100'}`}>
                Overdue Follow-ups
              </p>
              <p className="text-3xl font-bold mt-1">{overdueFollowUps}</p>
            </div>
            <div className="bg-white bg-opacity-20 p-3 rounded-lg">
              <AlertCircle className="w-8 h-8" />
            </div>
          </div>
        </div>
      </div>

      {/* Status Breakdown */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
          <TrendingUp className="w-5 h-5 text-primary-600" />
          Discipleship Journey Progress
        </h3>
        <div className="space-y-3">
          {statusBreakdown.map((status) => (
            <div key={status.value}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-gray-700">{status.label}</span>
                <span className="text-sm font-semibold text-gray-900">{status.count}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-primary-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${totalPeople > 0 ? (status.count / totalPeople) * 100 : 0}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Next Follow-ups */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Clock className="w-5 h-5 text-primary-600" />
            Next Follow-ups
          </h3>
          {nextFollowUps.length === 0 ? (
            <p className="text-gray-500 text-sm">No upcoming follow-ups scheduled.</p>
          ) : (
            <div className="space-y-3">
              {nextFollowUps.map((followUp) => {
                const isUrgent = isToday(new Date(followUp.date)) || isTomorrow(new Date(followUp.date));
                return (
                  <div
                    key={followUp.id}
                    className={`p-3 rounded-lg border ${
                      isUrgent ? 'bg-yellow-50 border-yellow-200' : 'bg-gray-50 border-gray-200'
                    }`}
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <p className="font-medium text-gray-900">{followUp.title}</p>
                        <p className="text-sm text-gray-600">with {getPersonName(followUp.personId)}</p>
                      </div>
                      <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                        isUrgent ? 'bg-yellow-200 text-yellow-800' : 'bg-gray-200 text-gray-700'
                      }`}>
                        {getDateLabel(followUp.date)}
                      </span>
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {format(new Date(followUp.date), 'h:mm a')}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Recent Additions */}
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Users className="w-5 h-5 text-primary-600" />
            Recently Added
          </h3>
          {recentPeople.length === 0 ? (
            <p className="text-gray-500 text-sm">No people added yet.</p>
          ) : (
            <div className="space-y-3">
              {recentPeople.map((person) => (
                <div
                  key={person.id}
                  className="p-3 rounded-lg bg-gray-50 border border-gray-200"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="font-medium text-gray-900">{person.name}</p>
                      <p className="text-sm text-gray-600">{getStatusLabel(person.status)}</p>
                    </div>
                    <span className="text-xs text-gray-500">
                      {format(new Date(person.createdAt), 'MMM d')}
                    </span>
                  </div>
                  {person.tags && person.tags.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-2">
                      {person.tags.slice(0, 3).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2 py-0.5 rounded-full bg-primary-100 text-primary-700"
                        >
                          {tag}
                        </span>
                      ))}
                      {person.tags.length > 3 && (
                        <span className="text-xs px-2 py-0.5 text-gray-500">
                          +{person.tags.length - 3}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
