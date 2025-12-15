import React, { useState } from 'react';
import { Send, Heart, MessageCircle } from 'lucide-react';

const Comments = () => {
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState([
    { id: 1, user: 'John Smith', text: 'This is a great initiative! Looking forward to it.', time: '2 hours ago', likes: 5, replies: [] },
    { id: 2, user: 'Sarah Johnson', text: 'I agree with John. Can we have more details?', time: '1 hour ago', likes: 3, replies: [
      { id: 3, user: 'Mike Brown', text: 'Details will be shared next week.', time: '30 min ago', likes: 1 }
    ]},
  ]);

  const handleAddComment = () => {
    if (newComment.trim()) {
      setComments([...comments, {
        id: Math.max(...comments.map(c => c.id), 0) + 1,
        user: 'You',
        text: newComment,
        time: 'Just now',
        likes: 0,
        replies: []
      }]);
      setNewComment('');
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold text-gray-900">Comments & Discussion</h1>
        <p className="text-gray-600">Team conversations and feedback</p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-blue-100 p-6">
        <div className="mb-8 pb-6 border-b-2 border-blue-100">
          <div className="flex gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-500 text-white flex items-center justify-center font-bold flex-shrink-0">Y</div>
            <div className="flex-1">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Write a comment... mention @employee to tag them."
                className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                rows="3"
              />
              <button
                onClick={handleAddComment}
                className="mt-3 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium flex items-center gap-2"
              >
                <Send size={16} />
                Post Comment
              </button>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {comments.map((comment) => (
            <div key={comment.id}>
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center font-bold flex-shrink-0">
                  {comment.user.charAt(0)}
                </div>
                <div className="flex-1">
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-semibold text-gray-900">{comment.user}</h3>
                      <span className="text-xs text-gray-500">{comment.time}</span>
                    </div>
                    <p className="text-gray-700 mb-3">{comment.text}</p>
                  </div>
                  <div className="flex gap-4 mt-3 text-sm text-gray-600">
                    <button className="flex items-center gap-1 hover:text-red-600 transition">
                      <Heart size={14} />
                      <span>{comment.likes}</span>
                    </button>
                    <button className="flex items-center gap-1 hover:text-blue-600 transition">
                      <MessageCircle size={14} />
                      <span>Reply</span>
                    </button>
                  </div>
                </div>
              </div>

              {comment.replies && comment.replies.length > 0 && (
                <div className="ml-14 mt-4 space-y-4 border-l-2 border-blue-200 pl-4">
                  {comment.replies.map((reply) => (
                    <div key={reply.id} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold text-xs flex-shrink-0">
                        {reply.user.charAt(0)}
                      </div>
                      <div className="flex-1">
                        <div className="bg-blue-50 rounded-lg p-3">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-semibold text-gray-900 text-sm">{reply.user}</h3>
                            <span className="text-xs text-gray-500">{reply.time}</span>
                          </div>
                          <p className="text-gray-700 text-sm">{reply.text}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Comments;

