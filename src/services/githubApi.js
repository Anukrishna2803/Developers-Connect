import axios from 'axios';

// Create an axios instance
const api = axios.create({
  baseURL: 'https://api.github.com',
});

// Since GitHub API has rate limits for unauthenticated requests,
// we'll mix some hardcoded top developers with real fetch logic.
const MOCK_DEVELOPERS = [
  { login: 'torvalds', language: 'C', location: 'Portland, OR' },
  { login: 'danabramov', language: 'JavaScript', location: 'London, UK' },
  { login: 'gaearon', language: 'JavaScript', location: 'London' },
  { login: 'yyx990803', language: 'TypeScript', location: 'New Jersey' },
  { login: 'tj', language: 'JavaScript', location: 'Victoria, BC' },
  { login: 'sindresorhus', language: 'TypeScript', location: 'Paris, France' },
  { login: 'ryanflorence', language: 'JavaScript', location: 'USA' },
  { login: 'kentcdodds', language: 'TypeScript', location: 'Utah, USA' },
  { login: 'cassidoo', language: 'JavaScript', location: 'Chicago, IL' },
  { login: 'getify', language: 'JavaScript', location: 'USA' },
  { login: 'mjackson', language: 'JavaScript', location: 'Carlsbad, CA' },
  { login: 'sebmarkbage', language: 'JavaScript', location: 'USA' },
];

export const getDevelopers = async (query = '', language = '', location = '') => {
  try {
    // If there is no specific query, return mock detailed data by fetching them
    // To avoid rate limits on generic searches, we map over mock ones if no query
    if (!query && !language && !location) {
      const promises = MOCK_DEVELOPERS.map(dev => api.get(`/users/${dev.login}`));
      const results = await Promise.all(promises);
      return results.map(res => ({
        id: res.data.id,
        login: res.data.login,
        name: res.data.name,
        avatar_url: res.data.avatar_url,
        bio: res.data.bio,
        location: res.data.location,
        followers: res.data.followers,
        following: res.data.following,
        public_repos: res.data.public_repos,
        html_url: res.data.html_url,
        // Mock some languages since user endpoint doesn't return primary language directly
        language: MOCK_DEVELOPERS.find(d => d.login === res.data.login)?.language || 'JavaScript'
      }));
    }

    // Use GitHub Search API
    let q = query || 'type:user';
    if (language) q += ` language:${language}`;
    if (location) q += ` location:${location}`;

    const res = await api.get(`/search/users?q=${encodeURIComponent(q)}&per_page=12`);
    
    // We need to fetch details for each user to get bio, location, etc.
    // To save rate limit, we will just return basic data or a few detailed ones.
    const users = res.data.items.slice(0, 12);
    const detailedPromises = users.map(u => api.get(`/users/${u.login}`).catch(() => ({ data: u })));
    const detailedResults = await Promise.all(detailedPromises);
    
    return detailedResults.map(r => ({
      id: r.data.id,
      login: r.data.login,
      name: r.data.name || r.data.login,
      avatar_url: r.data.avatar_url,
      bio: r.data.bio,
      location: r.data.location || 'Unknown',
      followers: r.data.followers || 0,
      following: r.data.following || 0,
      public_repos: r.data.public_repos || 0,
      html_url: r.data.html_url,
      language: language || 'Various' // Fallback
    }));
  } catch (error) {
    console.error('Error fetching developers:', error);
    // Return fallback mock data on error (e.g., rate limit)
    return MOCK_DEVELOPERS.map((dev, index) => ({
      id: index,
      login: dev.login,
      name: dev.login,
      avatar_url: `https://avatars.githubusercontent.com/${dev.login}`,
      bio: `A passionate ${dev.language} developer.`,
      location: dev.location,
      followers: Math.floor(Math.random() * 10000),
      following: Math.floor(Math.random() * 100),
      public_repos: Math.floor(Math.random() * 200),
      html_url: `https://github.com/${dev.login}`,
      language: dev.language
    }));
  }
};

export const getDeveloperProfile = async (username) => {
  try {
    const [userRes, reposRes] = await Promise.all([
      api.get(`/users/${username}`),
      api.get(`/users/${username}/repos?sort=stars&per_page=6`)
    ]);
    
    return {
      ...userRes.data,
      repos: reposRes.data
    };
  } catch (error) {
    console.error('Error fetching profile:', error);
    throw error;
  }
};
