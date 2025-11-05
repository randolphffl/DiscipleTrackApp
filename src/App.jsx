import { useState, useEffect } from 'react';
import { Users, BarChart3, Calendar, Heart, Plus, LogOut, BookOpen } from 'lucide-react';
import { onAuthStateChanged } from 'firebase/auth';
import Dashboard from './components/Dashboard';
import PeopleList from './components/PeopleList';
import FollowUps from './components/FollowUps';
import PrayerRequests from './components/PrayerRequests';
import Resources from './components/Resources';
import PersonModal from './components/PersonModal';
import Logo from './components/Logo';
import AuthPage from './components/Auth/AuthPage';
import { auth } from './firebase/config';
import { logOut } from './firebase/auth';
import {
  loadPeople,
  savePeople,
  loadPrayerRequests,
  savePrayerRequests,
  loadFollowUps,
  saveFollowUps,
  loadResources,
  saveResources,
} from './firebase/firestore';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [people, setPeople] = useState([]);
  const [prayerRequests, setPrayerRequests] = useState([]);
  const [followUps, setFollowUps] = useState([]);
  const [resources, setResources] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingPerson, setEditingPerson] = useState(null);

  // Listen for auth state changes
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Load data from Firestore when user logs in
  useEffect(() => {
    if (user) {
      loadUserData();
    } else {
      // Clear data when user logs out
      setPeople([]);
      setPrayerRequests([]);
      setFollowUps([]);
      setResources([]);
    }
  }, [user]);

  const loadUserData = async () => {
    if (!user) return;

    const { data: peopleData } = await loadPeople(user.uid);
    const { data: prayersData } = await loadPrayerRequests(user.uid);
    const { data: followUpsData } = await loadFollowUps(user.uid);
    const { data: resourcesData } = await loadResources(user.uid);

    setPeople(peopleData || []);
    setPrayerRequests(prayersData || []);
    setFollowUps(followUpsData || []);
    setResources(resourcesData || []);
  };

  // Save people to Firestore whenever it changes
  useEffect(() => {
    if (user && people.length >= 0) {
      savePeople(user.uid, people);
    }
  }, [people, user]);

  // Save prayer requests to Firestore whenever it changes
  useEffect(() => {
    if (user && prayerRequests.length >= 0) {
      savePrayerRequests(user.uid, prayerRequests);
    }
  }, [prayerRequests, user]);

  // Save follow-ups to Firestore whenever it changes
  useEffect(() => {
    if (user && followUps.length >= 0) {
      saveFollowUps(user.uid, followUps);
    }
  }, [followUps, user]);

  // Save resources to Firestore whenever it changes
  useEffect(() => {
    if (user && resources.length >= 0) {
      saveResources(user.uid, resources);
    }
  }, [resources, user]);

  const handleSignOut = async () => {
    await logOut();
  };

  // Resource handlers
  const handleAddResource = (resourceData) => {
    const newResource = {
      ...resourceData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setResources([...resources, newResource]);
  };

  const handleEditResource = (resourceData) => {
    setResources(resources.map(r => r.id === resourceData.id ? resourceData : r));
  };

  const handleDeleteResource = (resourceId) => {
    setResources(resources.filter(r => r.id !== resourceId));
  };

  const handleAddPerson = () => {
    setEditingPerson(null);
    setIsModalOpen(true);
  };

  const handleEditPerson = (person) => {
    setEditingPerson(person);
    setIsModalOpen(true);
  };

  const handleSavePerson = (personData) => {
    if (editingPerson) {
      setPeople(people.map(p => p.id === editingPerson.id ? { ...personData, id: editingPerson.id } : p));
    } else {
      const newPerson = {
        ...personData,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      };
      setPeople([...people, newPerson]);
    }
    setIsModalOpen(false);
    setEditingPerson(null);
  };

  const handleDeletePerson = (personId) => {
    if (window.confirm('Are you sure you want to delete this person?')) {
      setPeople(people.filter(p => p.id !== personId));
      setPrayerRequests(prayerRequests.filter(pr => pr.personId !== personId));
      setFollowUps(followUps.filter(fu => fu.personId !== personId));
    }
  };

  const handleAddPrayerRequest = (personId, request) => {
    const newRequest = {
      id: Date.now().toString(),
      personId,
      request,
      createdAt: new Date().toISOString(),
      answered: false,
    };
    setPrayerRequests([...prayerRequests, newRequest]);
  };

  const handleTogglePrayerAnswered = (requestId) => {
    setPrayerRequests(prayerRequests.map(pr =>
      pr.id === requestId ? { ...pr, answered: !pr.answered } : pr
    ));
  };

  const handleDeletePrayerRequest = (requestId) => {
    setPrayerRequests(prayerRequests.filter(pr => pr.id !== requestId));
  };

  const handleAddFollowUp = (personId, followUpData) => {
    const newFollowUp = {
      id: Date.now().toString(),
      personId,
      ...followUpData,
      createdAt: new Date().toISOString(),
      completed: false,
    };
    setFollowUps([...followUps, newFollowUp]);
  };

  const handleToggleFollowUpComplete = (followUpId) => {
    setFollowUps(followUps.map(fu =>
      fu.id === followUpId ? { ...fu, completed: !fu.completed } : fu
    ));
  };

  const handleDeleteFollowUp = (followUpId) => {
    setFollowUps(followUps.filter(fu => fu.id !== followUpId));
  };

  const tabs = [
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'people', label: 'People', icon: Users },
    { id: 'followups', label: 'Follow-ups', icon: Calendar },
    { id: 'prayers', label: 'Prayer Requests', icon: Heart },
    { id: 'resources', label: 'Resources', icon: BookOpen },
  ];

  // Show loading screen
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Logo className="w-16 h-16 mx-auto mb-4" variant="color" />
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show auth page if not logged in
  if (!user) {
    return <AuthPage onAuthSuccess={setUser} />;
  }

  // Main app (user is logged in)
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center gap-3">
              <Logo className="w-10 h-10" variant="color" />
              <div>
                <h1 className="text-2xl font-bold text-gray-900">DiscipleTrack</h1>
                <p className="text-sm text-gray-600">Campus Ministry Dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right mr-3">
                <p className="text-sm font-medium text-gray-900">{user.displayName || user.email}</p>
                <p className="text-xs text-gray-500">Signed in</p>
              </div>
              <button
                onClick={handleAddPerson}
                className="btn-primary"
              >
                <Plus className="w-5 h-5" />
                <span className="hidden sm:inline">Add Person</span>
              </button>
              <button
                onClick={handleSignOut}
                className="btn-secondary"
                title="Sign Out"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <nav className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8 overflow-x-auto">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 py-4 px-1 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                    activeTab === tab.id
                      ? 'border-primary-600 text-primary-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'dashboard' && (
          <Dashboard
            people={people}
            prayerRequests={prayerRequests}
            followUps={followUps}
          />
        )}
        {activeTab === 'people' && (
          <PeopleList
            people={people}
            onEdit={handleEditPerson}
            onDelete={handleDeletePerson}
            onAddPrayerRequest={handleAddPrayerRequest}
            onAddFollowUp={handleAddFollowUp}
            prayerRequests={prayerRequests}
            followUps={followUps}
          />
        )}
        {activeTab === 'followups' && (
          <FollowUps
            followUps={followUps}
            people={people}
            onToggleComplete={handleToggleFollowUpComplete}
            onDelete={handleDeleteFollowUp}
          />
        )}
        {activeTab === 'prayers' && (
          <PrayerRequests
            prayerRequests={prayerRequests}
            people={people}
            onToggleAnswered={handleTogglePrayerAnswered}
            onDelete={handleDeletePrayerRequest}
          />
        )}
        {activeTab === 'resources' && (
          <Resources
            resources={resources}
            onAddResource={handleAddResource}
            onEditResource={handleEditResource}
            onDeleteResource={handleDeleteResource}
          />
        )}
      </main>

      {/* Person Modal */}
      {isModalOpen && (
        <PersonModal
          person={editingPerson}
          onSave={handleSavePerson}
          onClose={() => {
            setIsModalOpen(false);
            setEditingPerson(null);
          }}
        />
      )}
    </div>
  );
}

export default App;
