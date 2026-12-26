
class ApiClient {
  constructor(request, baseURL = process.env.API_BASE_URL) {
    if (!baseURL) {
      throw new Error('API_BASE_URL is not configured in .env');
    }

    this.request = request;
    this.baseURL = baseURL.endsWith('/')
      ? baseURL
      : `${baseURL}/`;
  }

  buildUrl(path) {
    return new URL(path.replace(/^\//, ''), this.baseURL).toString();
  }

  async get(path, options = {}) {
    return this.request.get(this.buildUrl(path), options);
  }

  async post(path, data, options = {}) {
    return this.request.post(this.buildUrl(path), {
      ...options,
      data
    });
  }

  async put(path, data, options = {}) {
    return this.request.put(this.buildUrl(path), {
      ...options,
      data
    });
  }

  async patch(path, data, options = {}) {
    return this.request.patch(this.buildUrl(path), {
      ...options,
      data
    });
  }

  async delete(path, options = {}) {
    return this.request.delete(this.buildUrl(path), options);
  }
}

module.exports = { ApiClient };
