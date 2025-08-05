const API_BASE_URL = 'https://api.thecatapi.com/v1';
const API_KEY = import.meta.env.VITE_CAT_API_KEY;

const headers = {
  'Content-Type': 'application/json',
  'x-api-key': API_KEY || '',
};

export class CatApiError extends Error {
  constructor(message: string, public status?: number) {
    super(message);
    this.name = 'CatApiError';
  }
}

export const catApi = {
  async fetchImages(limit: number = 10) {
    try {
      const response = await fetch(`${API_BASE_URL}/images/search?limit=${limit}`, {
        headers,
      });
      
      if (!response.ok) {
        throw new CatApiError(`Failed to fetch images: ${response.statusText}`, response.status);
      }
      
      return await response.json();
    } catch (error) {
      if (error instanceof CatApiError) {
        throw error;
      }
      throw new CatApiError('Network error: Unable to fetch cat images');
    }
  },

  async vote(imageId: string, subId: string, value: 1 | -1) {
    try {
   console.log('Cat API initialized with base URL:',API_KEY)

      const response = await fetch(`${API_BASE_URL}/votes`, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          image_id: imageId,
          sub_id: subId,
          value,
        }),
      });
      
      if (!response.ok) {
        throw new CatApiError(`Failed to vote: ${response.statusText}`, response.status);
      }
      
      return await response.json();
    } catch (error) {
      if (error instanceof CatApiError) {
        throw error;
      }
      throw new CatApiError('Network error: Unable to submit vote');
    }
  },

  async fetchUserVotes(subId: string) {
    try {
      const response = await fetch(`${API_BASE_URL}/votes?sub_id=${subId}`, {
        headers,
      });
      
      if (!response.ok) {
        throw new CatApiError(`Failed to fetch votes: ${response.statusText}`, response.status);
      }
      
      return await response.json();
    } catch (error) {
      if (error instanceof CatApiError) {
        throw error;
      }
      throw new CatApiError('Network error: Unable to fetch your votes');
    }
  },
};