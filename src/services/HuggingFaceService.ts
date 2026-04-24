import Config from 'react-native-config';
import api from '../axios/apiInterceptor';
import { HUGGING_FACE_API } from '../axios/endpoints';

export const getSongSuggestionsFromAI = async (
  prompt: string,
  modelName: string = 'Qwen/Qwen2.5-72B-Instruct',
) => {
  try {
    const response = await api.post(
      HUGGING_FACE_API,
      {
        model: modelName,
        messages: [{ role: 'user', content: prompt }],
      },
      {
        headers: {
          Authorization: `Bearer ${Config.HF_API_KEY}wejbfjhewfb`,
          'Content-Type': 'application/json',
        },
      },
    );

    return response.data;
  } catch (error) {
    console.error('Failed to fetch:', error);
    throw error;
  }
};
