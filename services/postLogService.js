const PostLogRepo = require('../repos/postLogRepo');

const createPostWithLog = async (postData) => {
  return await PostLogRepo.createPostWithLog(postData); 
};

module.exports = {
  createPostWithLog
};