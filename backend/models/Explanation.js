const mongoose = require('mongoose');

const explanationSchema = new mongoose.Schema({
  author: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  problemId: {
    type: String,
    required: [true, 'Problem ID is required'],
    trim: true
  },
  problemName: {
    type: String,
    required: [true, 'Problem name is required'],
    trim: true,
    maxlength: [200, 'Problem name cannot exceed 200 characters']
  },
  title: {
    type: String,
    required: [true, 'Explanation title is required'],
    trim: true,
    maxlength: [200, 'Title cannot exceed 200 characters']
  },
  content: {
    type: String,
    required: [true, 'Explanation content is required'],
    maxlength: [50000, 'Content cannot exceed 50000 characters']
  },
  code: {
    type: String,
    required: [true, 'Solution code is required'],
    maxlength: [10000, 'Code cannot exceed 10000 characters']
  },
  programmingLanguage: {
    type: String,
    enum: ['cpp', 'c', 'java', 'python'],
    default: 'cpp'
  },
  difficulty: {
    type: String,
    enum: ['easy', 'medium', 'hard'],
    default: 'medium'
  },
  tags: [{
    type: String,
    trim: true
  }],
  likes: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User'
  }],
  views: {
    type: Number,
    default: 0
  },
  isPublic: {
    type: Boolean,
    default: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Index for searching
explanationSchema.index({ problemId: 1, author: 1 });
explanationSchema.index({ problemName: 'text', title: 'text', content: 'text' });
explanationSchema.index({ createdAt: -1 });

// Virtual for like count
explanationSchema.virtual('likeCount').get(function() {
  return this.likes.length;
});

// Method to increment views
explanationSchema.methods.incrementViews = function() {
  this.views += 1;
  return this.save();
};

// Method to toggle like
explanationSchema.methods.toggleLike = function(userId) {
  const userIdString = userId.toString();
  const likeIndex = this.likes.findIndex(like => like.toString() === userIdString);
  
  if (likeIndex > -1) {
    this.likes.splice(likeIndex, 1);
  } else {
    this.likes.push(userId);
  }
  
  return this.save();
};

module.exports = mongoose.model('Explanation', explanationSchema);
