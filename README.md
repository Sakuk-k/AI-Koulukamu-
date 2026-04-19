# AI-Koulukamu (StudyBuddy AI)

## Project Description

AI-Koulukamu is a web application that helps students understand study topics using an AI assistant. The user can ask questions and choose different modes such as explanation, summarization, or quiz generation. The goal of the application is to make studying easier by providing quick AI-generated explanations and learning support.

The application allows students to interact with an AI model through a simple chat interface. The AI responds to user questions and adapts its response style based on the selected mode.

---

## Architecture Overview

The application follows a simple AI web application architecture:

React Frontend → FastAPI Backend → Ollama (Llama3 Local LLM)

**Frontend**

* Built with React
* Provides a chat interface for the user
* Sends requests to the backend using Axios

**Backend**

* Built with FastAPI (Python)
* Handles API requests from the frontend
* Generates prompts and sends them to the AI model

**LLM Provider**

* Ollama running the Llama3 model locally
* Generates AI responses for the application

This architecture allows the frontend to communicate with the AI model through a backend API.

---

## Technical Choices

**React**

* Used to build the user interface and chat system
* Allows dynamic updates and state management for the chat history

**FastAPI**

* Lightweight and fast Python web framework
* Used to create the backend API endpoint `/chat`

**Ollama + Llama3**

* Runs a local large language model
* Removes the need for cloud API keys or paid services
* Makes the application run locally on the developer's machine

**Axios**

* Used in the React frontend to send HTTP requests to the FastAPI backend.

---

## Setup and Running Instructions

### 1. Clone the repository

git clone YOUR_GITHUB_REPO_LINK

cd ai-koulukamu

### 2. Install backend dependencies

cd backend

pip install -r requirements.txt

### 3. Install Ollama and download the model

Install Ollama from:

https://ollama.com

Then run:

ollama run llama3

This downloads and starts the Llama3 model locally.

---

### 4. Start the backend server

cd backend

uvicorn main:app --reload

Backend will run at:

http://localhost:8000

---

### 5. Install frontend dependencies

cd frontend

npm install

---

### 6. Start the frontend

npm run dev

Frontend will run at:

http://localhost:5173

---

## Known Limitations

* The application uses a local LLM, so responses may be slower compared to cloud-based AI models.
* Chat history is stored only in the frontend state and is not persisted.
* The application currently supports only a single user session.
* Error handling is basic and could be improved for production use.

For a production system, improvements could include:

* persistent chat storage
* authentication and multi-user support
* deployment to a cloud environment
* improved UI and error handling.

---

## AI Tools Used in Development

AI tools were used to assist with development and debugging of the project.

ChatGPT was used for:

* debugging React and FastAPI code
* improving the chat user interface
* helping structure the backend AI integration
* generating example documentation and README structure.

The final implementation was reviewed and modified by the developer.
