const Explanation = require('../models/Explanation');
const User = require('../models/User');

class ExplanationService {
  /**
   * Create a new explanation
   */
  static async createExplanation(authorId, explanationData) {
    try {
      const explanation = new Explanation({
        author: authorId,
        ...explanationData
      });

      const savedExplanation = await explanation.save();
      
      // Populate author information
      await savedExplanation.populate('author', 'username fullName level');
      
      return savedExplanation;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get all explanations with pagination and filters
   */
  static async getAllExplanations(page = 1, limit = 10, filters = {}) {
    try {
      const skip = (page - 1) * limit;
      const query = { isPublic: true };

      // Add search filter
      if (filters.search) {
        query.$or = [
          { problemId: { $regex: filters.search, $options: 'i' } },
          { problemName: { $regex: filters.search, $options: 'i' } },
          { title: { $regex: filters.search, $options: 'i' } }
        ];
      }

      // Add difficulty filter
      if (filters.difficulty) {
        query.difficulty = filters.difficulty;
      }

      // Add language filter
      if (filters.programmingLanguage) {
        query.programmingLanguage = filters.programmingLanguage;
      }

      const explanations = await Explanation.find(query)
        .populate('author', 'username fullName level')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

      const total = await Explanation.countDocuments(query);

      return {
        explanations,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get user's explanations
   */
  static async getUserExplanations(authorId, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;

      const explanations = await Explanation.find({ author: authorId })
        .populate('author', 'username fullName level')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

      const total = await Explanation.countDocuments({ author: authorId });

      return {
        explanations,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Get explanation by ID
   */
  static async getExplanationById(explanationId, viewerId = null) {
    try {
      const explanation = await Explanation.findById(explanationId)
        .populate('author', 'username fullName level avatar');

      if (!explanation) {
        throw new Error('Explanation not found');
      }

      // Increment view count if viewer is different from author
      if (viewerId && explanation.author._id.toString() !== viewerId.toString()) {
        await explanation.incrementViews();
      }

      return explanation;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Update explanation
   */
  static async updateExplanation(explanationId, authorId, updateData) {
    try {
      const explanation = await Explanation.findOne({
        _id: explanationId,
        author: authorId
      });

      if (!explanation) {
        throw new Error('Explanation not found or you are not authorized to update it');
      }

      // Update allowed fields
      const allowedUpdates = ['problemName', 'title', 'content', 'code', 'language', 'difficulty', 'tags', 'isPublic'];
      allowedUpdates.forEach(field => {
        if (updateData[field] !== undefined) {
          explanation[field] = updateData[field];
        }
      });

      explanation.updatedAt = new Date();
      await explanation.save();
      await explanation.populate('author', 'username fullName level');

      return explanation;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Delete explanation
   */
  static async deleteExplanation(explanationId, authorId) {
    try {
      const explanation = await Explanation.findOneAndDelete({
        _id: explanationId,
        author: authorId
      });

      if (!explanation) {
        throw new Error('Explanation not found or you are not authorized to delete it');
      }

      return { message: 'Explanation deleted successfully' };
    } catch (error) {
      throw error;
    }
  }

  /**
   * Toggle like on explanation
   */
  static async toggleLike(explanationId, userId) {
    try {
      const explanation = await Explanation.findById(explanationId);

      if (!explanation) {
        throw new Error('Explanation not found');
      }

      await explanation.toggleLike(userId);
      await explanation.populate('author', 'username fullName level');

      return explanation;
    } catch (error) {
      throw error;
    }
  }

  /**
   * Search explanations
   */
  static async searchExplanations(searchTerm, page = 1, limit = 10) {
    try {
      const skip = (page - 1) * limit;

      const explanations = await Explanation.find({
        $and: [
          { isPublic: true },
          {
            $or: [
              { problemId: { $regex: searchTerm, $options: 'i' } },
              { problemName: { $regex: searchTerm, $options: 'i' } },
              { title: { $regex: searchTerm, $options: 'i' } },
              { content: { $regex: searchTerm, $options: 'i' } }
            ]
          }
        ]
      })
        .populate('author', 'username fullName level')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit);

      const total = await Explanation.countDocuments({
        $and: [
          { isPublic: true },
          {
            $or: [
              { problemId: { $regex: searchTerm, $options: 'i' } },
              { problemName: { $regex: searchTerm, $options: 'i' } },
              { title: { $regex: searchTerm, $options: 'i' } },
              { content: { $regex: searchTerm, $options: 'i' } }
            ]
          }
        ]
      });

      return {
        explanations,
        pagination: {
          page,
          limit,
          total,
          pages: Math.ceil(total / limit)
        }
      };
    } catch (error) {
      throw error;
    }
  }
}

module.exports = ExplanationService;
