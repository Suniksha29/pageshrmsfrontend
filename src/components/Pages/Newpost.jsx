import React, { useState } from 'react';
import { Send, FileUp, Image } from 'lucide-react';

const NewPost = () => {
  const [postData, setPostData] = useState({
    title: '',
    content: '',
    type: 'general',
    attachments: [],
  });

  const postTypes = [
    { value: 'general', label: 'General Update' },
    { value: 'accounts', label: 'Annual Accounts' },
    { value: 'event', label: 'Event' },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Post published successfully!');
    setPostData({ title: '', content: '', type: 'general', attachments: [] });
  };

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">Create New Post</h1>
        <p className="text-gray-600">Share updates with your team and organization</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-sm border border-blue-100 p-8 space-y-6">
        <div>
          <label className="block text-lg font-bold text-gray-900 mb-4">What type of post is this?</label>
          <div className="space-y-3">
            {postTypes.map((type) => (
              <label key={type.value} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg cursor-pointer hover:bg-blue-50 transition">
                <input
                  type="radio"
                  name="postType"
                  value={type.value}
                  checked={postData.type === type.value}
                  onChange={(e) => setPostData({...postData, type: e.target.value})}
                  className="w-4 h-4 accent-blue-600"
                />
                <span className="font-medium text-gray-900">{type.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">Title</label>
          <input
            type="text"
            value={postData.title}
            onChange={(e) => setPostData({...postData, title: e.target.value})}
            placeholder="Enter post title..."
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-2">Content</label>
          <textarea
            value={postData.content}
            onChange={(e) => setPostData({...postData, content: e.target.value})}
            placeholder="Write something here... mention @employee to tag them."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            rows="6"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-900 mb-3">Attachments</label>
          <div className="flex gap-3">
            <button type="button" className="flex items-center gap-2 px-4 py-2 border-2 border-dashed border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 transition font-medium">
              <Image size={18} />
              Upload Image
            </button>
            <button type="button" className="flex items-center gap-2 px-4 py-2 border-2 border-dashed border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 transition font-medium">
              <FileUp size={18} />
              Videos or Document
            </button>
          </div>
        </div>

        <div className="border-t-2 border-blue-100 pt-6 flex flex-wrap gap-3">
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium flex items-center gap-2">
            <Send size={16} />
            Publish Post
          </button>
          <button type="button" className="bg-gray-200 text-gray-900 px-6 py-2 rounded-lg hover:bg-gray-300 transition font-medium">
            Save Draft
          </button>
          <button type="button" className="bg-red-100 text-red-700 px-6 py-2 rounded-lg hover:bg-red-200 transition font-medium">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default NewPost;
