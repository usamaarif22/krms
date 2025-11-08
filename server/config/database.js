import mongoose from 'mongoose';

const dbOptions = {
  useNewUrlParser: true,
  useUnifiedTopology: true
};

const Database = () => {
  if (![1, 2].includes(mongoose.connection.readyState)) {
    mongoose
      .connect(process.env.MONGO_URL, dbOptions)
      .then(() => console.log('INFO - MongoDB connected.'))
      .catch((err) => console.log('ERROR - Database Error', err));
  }
};

export default Database;
