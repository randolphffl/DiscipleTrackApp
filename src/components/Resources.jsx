import { useState } from 'react';
import { BookOpen, FileText, Link as LinkIcon, Download, ExternalLink, Plus, X, Edit2, Trash2, Users, User } from 'lucide-react';
import SharedResources from './SharedResources';

function Resources({ resources, onAddResource, onEditResource, onDeleteResource }) {
  const [viewMode, setViewMode] = useState('shared'); // 'shared' or 'personal'
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingResource, setEditingResource] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    type: 'pdf', // pdf, link, document
    url: '',
    category: 'discipleship'
  });
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'All Resources' },
    { value: 'discipleship', label: 'Discipleship' },
    { value: 'evangelism', label: 'Evangelism' },
    { value: 'bible-study', label: 'Bible Study' },
    { value: 'prayer', label: 'Prayer' },
    { value: 'leadership', label: 'Leadership' },
    { value: 'other', label: 'Other' }
  ];

  const resourceTypes = [
    { value: 'pdf', label: 'PDF Document', icon: FileText },
    { value: 'link', label: 'Web Link', icon: LinkIcon },
    { value: 'document', label: 'Document', icon: BookOpen }
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (editingResource) {
      onEditResource({ ...formData, id: editingResource.id });
    } else {
      onAddResource(formData);
    }
    
    handleCloseModal();
  };

  const handleEdit = (resource) => {
    setEditingResource(resource);
    setFormData({
      title: resource.title,
      description: resource.description,
      type: resource.type,
      url: resource.url,
      category: resource.category
    });
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingResource(null);
    setFormData({
      title: '',
      description: '',
      type: 'pdf',
      url: '',
      category: 'discipleship'
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Filter resources
  const filteredResources = resources.filter(resource => {
    const matchesSearch = resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || resource.category === filterCategory;
    return matchesSearch && matchesCategory;
  });

  const getResourceIcon = (type) => {
    const resourceType = resourceTypes.find(rt => rt.value === type);
    return resourceType ? resourceType.icon : FileText;
  };

  const getCategoryLabel = (category) => {
    const cat = categories.find(c => c.value === category);
    return cat ? cat.label : category;
  };

  const getCategoryColor = (category) => {
    const colors = {
      discipleship: 'bg-blue-100 text-blue-800',
      evangelism: 'bg-green-100 text-green-800',
      'bible-study': 'bg-purple-100 text-purple-800',
      prayer: 'bg-pink-100 text-pink-800',
      leadership: 'bg-orange-100 text-orange-800',
      other: 'bg-gray-100 text-gray-800'
    };
    return colors[category] || colors.other;
  };

  return (
    <div className="space-y-6">
      {/* Header with View Toggle */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Resources</h2>
          <p className="text-gray-600 mt-1">Discipleship materials, guides, and helpful links</p>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setViewMode('shared')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              viewMode === 'shared'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <Users className="w-4 h-4" />
            Shared
          </button>
          <button
            onClick={() => setViewMode('personal')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              viewMode === 'personal'
                ? 'bg-primary-600 text-white'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            <User className="w-4 h-4" />
            My Resources
          </button>
        </div>
      </div>

      {/* Show Shared Resources or Personal Resources */}
      {viewMode === 'shared' ? (
        <SharedResources />
      ) : (
        <>
          {/* Personal Resources Section */}
          <div className="flex justify-between items-center">
            <h3 className="text-lg font-semibold text-gray-900">My Personal Resources</h3>
            <button
              onClick={() => setIsModalOpen(true)}
              className="btn-primary"
            >
              <Plus className="w-5 h-5" />
              Add Resource
            </button>
          </div>

          {/* Search and Filter */}
          <div className="card">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Search Resources
            </label>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search by title or description..."
              className="input-field"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Filter by Category
            </label>
            <select
              value={filterCategory}
              onChange={(e) => setFilterCategory(e.target.value)}
              className="input-field"
            >
              {categories.map(cat => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Resources Grid */}
      {filteredResources.length === 0 ? (
        <div className="card text-center py-12">
          <BookOpen className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-medium text-gray-900 mb-2">No resources yet</h3>
          <p className="text-gray-600 mb-4">
            {searchTerm || filterCategory !== 'all' 
              ? 'No resources match your search criteria' 
              : 'Add your first discipleship resource to get started'}
          </p>
          {!searchTerm && filterCategory === 'all' && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="btn-primary mx-auto"
            >
              <Plus className="w-5 h-5" />
              Add Resource
            </button>
          )}
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredResources.map(resource => {
            const Icon = getResourceIcon(resource.type);
            return (
              <div key={resource.id} className="card hover:shadow-lg transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="bg-primary-100 text-primary-600 p-2 rounded-lg">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{resource.title}</h3>
                    </div>
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {resource.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className={`text-xs px-2 py-1 rounded-full ${getCategoryColor(resource.category)}`}>
                    {getCategoryLabel(resource.category)}
                  </span>

                  <div className="flex gap-2">
                    <a
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-700 p-1"
                      title={resource.type === 'pdf' ? 'Download' : 'Open Link'}
                    >
                      {resource.type === 'pdf' ? (
                        <Download className="w-4 h-4" />
                      ) : (
                        <ExternalLink className="w-4 h-4" />
                      )}
                    </a>
                    <button
                      onClick={() => handleEdit(resource)}
                      className="text-gray-400 hover:text-gray-600 p-1"
                      title="Edit"
                    >
                      <Edit2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => {
                        if (window.confirm('Are you sure you want to delete this resource?')) {
                          onDeleteResource(resource.id);
                        }
                      }}
                      className="text-gray-400 hover:text-red-600 p-1"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

          {/* Add/Edit Resource Modal */}
          {isModalOpen && (
            <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
              <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center p-6 border-b border-gray-200">
                  <h2 className="text-xl font-bold text-gray-900">
                    {editingResource ? 'Edit Resource' : 'Add New Resource'}
                  </h2>
                  <button
                    onClick={handleCloseModal}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleChange}
                  className="input-field"
                  placeholder="e.g., Discipleship 101 Guide"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Description
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  className="input-field"
                  rows="3"
                  placeholder="Brief description of this resource..."
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Resource Type *
                  </label>
                  <select
                    name="type"
                    value={formData.type}
                    onChange={handleChange}
                    className="input-field"
                    required
                  >
                    {resourceTypes.map(type => (
                      <option key={type.value} value={type.value}>{type.label}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category *
                  </label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="input-field"
                    required
                  >
                    {categories.filter(c => c.value !== 'all').map(cat => (
                      <option key={cat.value} value={cat.value}>{cat.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {formData.type === 'pdf' ? 'PDF URL or Path *' : 'Link URL *'}
                </label>
                <input
                  type="url"
                  name="url"
                  value={formData.url}
                  onChange={handleChange}
                  className="input-field"
                  placeholder={formData.type === 'pdf' 
                    ? 'https://example.com/discipleship-guide.pdf' 
                    : 'https://example.com/resource'}
                  required
                />
                <p className="text-xs text-gray-500 mt-1">
                  {formData.type === 'pdf' 
                    ? 'Upload your PDF to a cloud service (Google Drive, Dropbox, etc.) and paste the shareable link here' 
                    : 'Enter the full URL including https://'}
                </p>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  className="btn-primary flex-1"
                >
                  {editingResource ? 'Update Resource' : 'Add Resource'}
                </button>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="btn-secondary"
                >
                  Cancel
                </button>
              </div>
            </form>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default Resources;
