const BASE = "https://hacker-news.firebaseio.com/v0";
import axios from "axios";
export const getTopStoriesIds = async () => {
  const response = await axios.get(`${BASE}/topstories.json`);
  const storyIds = response.data;
  return storyIds.slice(0, 30);
};

export const getStory = async (id) => {
  const response = await axios.get(`${BASE}/item/${id}.json`);
  const story = response.data;
  return story;
};

export const getTopStories = async () => {
  const topStoriesIds = await getTopStoriesIds();

  const stories = [];
  for (const id of topStoriesIds) {
    const story = await getStory(id);
    stories.push(story);
    await new Promise((r) => setTimeout(r, 50)); //added timeout to avoid rate limiting by firebase
  }
  return stories;
};
