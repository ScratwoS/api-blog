const PostRepo = require('../repos/postRepo');

const searchPostsByTag = async (tag) => {
  return await PostRepo.searchPostsByTag(tag);
};

module.exports = {
  searchPostsByTag
};
