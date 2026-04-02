import { configureStore } from '@reduxjs/toolkit';

import { postReducer } from '../reducers/post';

const store = configureStore({
  reducer: {
    posts: postReducer,
  },
});

export default store;
