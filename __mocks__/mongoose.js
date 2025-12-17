const mongoose = jest.createMockFromModule('mongoose');

mongoose.connect = jest.fn().mockResolvedValue(undefined);
mongoose.model = jest.fn((name, schema) => {
  return jest.fn();
});
mongoose.Schema = jest.fn();

module.exports = mongoose;
