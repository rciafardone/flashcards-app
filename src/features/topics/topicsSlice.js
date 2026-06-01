import { createSlice } from '@reduxjs/toolkit';

const topicsSlice = createSlice({
  name: 'topics',
  initialState: {
    topics: {}
  },
  reducers: {
    addTopic: (state, action) => {
      const { id, name, icon } = action.payload;
      state.topics[id] = {
        id: id,
        name: name,
        icon: icon,
        quizIds: [] // This is where the quiz IDs will be collected
      };
    },
    // Add the new reducer action here
    addQuizIdToTopic: (state, action) => {
      const { id, topicId } = action.payload;
      // Find the topic by its topicId and push the new quiz id into its quizIds array
      if (state.topics[topicId]) {
        state.topics[topicId].quizIds.push(id);
      }
    }
  }
});

export const selectTopics = (state) => state.topics.topics;

// Make sure to export your new action creator!
export const { addTopic, addQuizIdToTopic } = topicsSlice.actions;

export default topicsSlice.reducer;