const ExplanationService = require('../services/explanationService');
const ApiResponse = require('../utils/ApiResponse');

class ExplanationController {
  /**
   * Create a new explanation
   */
  static async createExplanation(req, res, next) {
    try {
      const authorId = req.user.id;
      const explanationData = req.body;

      console.log('Received explanation data:', JSON.stringify(explanationData, null, 2));

      const explanation = await ExplanationService.createExplanation(authorId, explanationData);

      return ApiResponse.created(res, 'Explanation created successfully', { explanation });
    } catch (error) {
      console.error('Create explanation error:', error.message);
      next(error);
    }
  }

  /**
   * Get all explanations
   */
  static async getAllExplanations(req, res, next) {
    try {
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;
      const filters = {
        search: req.query.search,
        difficulty: req.query.difficulty,
        programmingLanguage: req.query.programmingLanguage
      };

      const result = await ExplanationService.getAllExplanations(page, limit, filters);

      return ApiResponse.success(res, 'Explanations retrieved successfully', result);
    } catch (error) {
      console.error('Get explanations error:', error.message);
      next(error);
    }
  }

  /**
   * Get user's explanations
   */
  static async getUserExplanations(req, res, next) {
    try {
      const authorId = req.user.id;
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      const result = await ExplanationService.getUserExplanations(authorId, page, limit);

      return ApiResponse.success(res, 'User explanations retrieved successfully', result);
    } catch (error) {
      console.error('Get user explanations error:', error.message);
      next(error);
    }
  }

  /**
   * Get explanation by ID
   */
  static async getExplanationById(req, res, next) {
    try {
      const { id } = req.params;
      const viewerId = req.user?.id;

      const explanation = await ExplanationService.getExplanationById(id, viewerId);

      return ApiResponse.success(res, 'Explanation retrieved successfully', { explanation });
    } catch (error) {
      console.error('Get explanation error:', error.message);
      
      if (error.message.includes('not found')) {
        return ApiResponse.notFound(res, error.message);
      }
      
      next(error);
    }
  }

  /**
   * Update explanation
   */
  static async updateExplanation(req, res, next) {
    try {
      const { id } = req.params;
      const authorId = req.user.id;
      const updateData = req.body;

      const explanation = await ExplanationService.updateExplanation(id, authorId, updateData);

      return ApiResponse.success(res, 'Explanation updated successfully', { explanation });
    } catch (error) {
      console.error('Update explanation error:', error.message);
      
      if (error.message.includes('not found') || error.message.includes('not authorized')) {
        return ApiResponse.notFound(res, error.message);
      }
      
      next(error);
    }
  }

  /**
   * Delete explanation
   */
  static async deleteExplanation(req, res, next) {
    try {
      const { id } = req.params;
      const authorId = req.user.id;

      const result = await ExplanationService.deleteExplanation(id, authorId);

      return ApiResponse.success(res, 'Explanation deleted successfully', result);
    } catch (error) {
      console.error('Delete explanation error:', error.message);
      
      if (error.message.includes('not found') || error.message.includes('not authorized')) {
        return ApiResponse.notFound(res, error.message);
      }
      
      next(error);
    }
  }

  /**
   * Toggle like on explanation
   */
  static async toggleLike(req, res, next) {
    try {
      const { id } = req.params;
      const userId = req.user.id;

      const explanation = await ExplanationService.toggleLike(id, userId);

      return ApiResponse.success(res, 'Like toggled successfully', { explanation });
    } catch (error) {
      console.error('Toggle like error:', error.message);
      
      if (error.message.includes('not found')) {
        return ApiResponse.notFound(res, error.message);
      }
      
      next(error);
    }
  }

  /**
   * Search explanations
   */
  static async searchExplanations(req, res, next) {
    try {
      const { q: searchTerm } = req.query;
      const page = parseInt(req.query.page) || 1;
      const limit = parseInt(req.query.limit) || 10;

      if (!searchTerm) {
        return ApiResponse.error(res, 'Search term is required', 400);
      }

      const result = await ExplanationService.searchExplanations(searchTerm, page, limit);

      return ApiResponse.success(res, 'Search completed successfully', result);
    } catch (error) {
      console.error('Search explanations error:', error.message);
      next(error);
    }
  }
}

module.exports = ExplanationController;
