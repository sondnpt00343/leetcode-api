# LeetCode API - Code Submission and Execution Service

A RESTful API service that allows code submission and execution similar to LeetCode, powered by Judge0 API.

## 🚀 Features

- **Code Execution**: Submit code in multiple programming languages
- **Real-time Results**: Get execution results with detailed output
- **Problem Management**: Create, read, update, and delete coding problems
- **Batch Processing**: Submit multiple code submissions at once
- **Language Support**: Support for 40+ programming languages via Judge0
- **Validation**: Comprehensive input validation and error handling
- **Rate Limiting**: Built-in rate limiting for API protection
- **CORS Support**: Cross-origin resource sharing enabled

## 📋 Prerequisites

- Node.js (>=16.0.0)
- npm or yarn
- Judge0 API access (configured at http://103.20.96.192:2358)

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd leetcode-api
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```env
   PORT=3001
   NODE_ENV=development
   JUDGE0_API_URL=http://103.20.96.192:2358
   JUDGE0_API_KEY=your_api_key_here
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   CORS_ORIGIN=http://localhost:3000
   ```

4. **Start the server**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## 📚 API Documentation

### Base URL
```
http://localhost:3001/api
```

### Health Check
```http
GET /health
```

### API Overview
```http
GET /api
```

## 🔥 Code Submission API

### Submit Code for Execution
```http
POST /api/submissions
Content-Type: application/json

{
  "source_code": "print('Hello, World!')",
  "language_id": 71,
  "stdin": "",
  "expected_output": "Hello, World!",
  "cpu_time_limit": 2,
  "memory_limit": 128000,
  "wall_time_limit": 5
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "submission_id": "uuid-string",
    "judge0_token": "token-string",
    "status": "submitted",
    "message": "Code submitted successfully"
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### Get Submission Result
```http
GET /api/submissions/{submission_id}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "submission_id": "uuid-string",
    "status": "Accepted",
    "result": {
      "stdout": "Hello, World!",
      "stderr": "",
      "compile_output": "",
      "time": "0.001",
      "memory": 1024,
      "status": {
        "id": 3,
        "description": "Accepted"
      }
    },
    "submitted_at": "2024-01-01T00:00:00.000Z",
    "completed_at": "2024-01-01T00:00:01.000Z"
  }
}
```

### Batch Code Submission
```http
POST /api/submissions/batch
Content-Type: application/json

{
  "submissions": [
    {
      "source_code": "print('Hello')",
      "language_id": 71,
      "stdin": ""
    },
    {
      "source_code": "console.log('World')",
      "language_id": 63,
      "stdin": ""
    }
  ]
}
```

### Get All Submissions
```http
GET /api/submissions?page=1&limit=10
```

### Delete Submission
```http
DELETE /api/submissions/{submission_id}
```

## 📝 Problem Management API

### Get All Problems
```http
GET /api/problems?page=1&limit=10&difficulty=Easy&category=Array&search=two sum
```

### Get Problem by ID
```http
GET /api/problems/{problem_id}
```

### Create New Problem
```http
POST /api/problems
Content-Type: application/json

{
  "title": "Two Sum",
  "description": "Given an array of integers...",
  "difficulty": "Easy",
  "category": "Array",
  "tags": ["Array", "Hash Table"],
  "test_cases": [
    {
      "input": "nums = [2,7,11,15], target = 9",
      "expected_output": "[0,1]",
      "explanation": "Because nums[0] + nums[1] == 9"
    }
  ]
}
```

### Update Problem
```http
PUT /api/problems/{problem_id}
Content-Type: application/json

{
  "title": "Updated Title",
  "difficulty": "Medium"
}
```

### Delete Problem
```http
DELETE /api/problems/{problem_id}
```

### Get Problem Statistics
```http
GET /api/problems/stats
```

## 🔤 Programming Languages API

### Get Supported Languages
```http
GET /api/languages
```

**Response:**
```json
{
  "success": true,
  "data": {
    "languages": [
      {
        "id": 71,
        "name": "Python (3.8.1)",
        "source_file": "script.py",
        "compile_cmd": null,
        "run_cmd": "python3 script.py"
      }
    ],
    "total": 40,
    "popular_languages": [...]
  }
}
```

### Get Language by ID
```http
GET /api/languages/{language_id}
```

### Get System Information
```http
GET /api/languages/system-info
```

## 🔐 Error Handling

All API endpoints return standardized error responses:

```json
{
  "success": false,
  "error": {
    "message": "Error description",
    "status": 400,
    "details": "Additional error details"
  },
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 📊 Rate Limiting

- **Window**: 15 minutes
- **Limit**: 100 requests per IP
- **Response**: 429 Too Many Requests

## 🧪 Testing

```bash
# Run tests
npm test

# Run linting
npm run lint
```

## 🏗️ Project Structure

```
leetcode-api/
├── src/
│   ├── controllers/       # Request handlers
│   ├── routes/           # API routes
│   ├── services/         # Business logic
│   ├── middleware/       # Custom middleware
│   ├── models/          # Data models
│   ├── utils/           # Utility functions
│   └── config/          # Configuration files
├── server.js            # Main server file
├── package.json         # Dependencies
└── README.md           # Documentation
```

## 🌐 Judge0 Integration

This API integrates with Judge0 for code execution:

- **Endpoint**: http://103.20.96.192:2358
- **Features**: 40+ programming languages
- **Limits**: Configurable CPU time, memory, and wall time limits
- **Security**: Sandboxed execution environment

## 🔧 Configuration Options

### Submission Limits
- **Source Code**: Max 64KB
- **Input**: Max 1KB
- **Expected Output**: Max 1KB
- **CPU Time**: 0.1-15 seconds
- **Memory**: 1MB-512MB
- **Wall Time**: 1-20 seconds

### Popular Language IDs
- **Python 3**: 71
- **JavaScript (Node.js)**: 63
- **Java**: 62
- **C++**: 54
- **C**: 50
- **C#**: 51
- **Go**: 60
- **Rust**: 73

## 🚀 Deployment

1. **Set NODE_ENV to production**
2. **Configure environment variables**
3. **Use process manager like PM2**
4. **Set up reverse proxy (nginx)**
5. **Enable HTTPS**

## 📜 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📞 Support

For support and questions, please open an issue in the repository.
