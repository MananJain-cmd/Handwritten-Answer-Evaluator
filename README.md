# Handwritten Answer Evaluator (AnswerEval)

AnswerEval is a full-stack application that automates the recognition and evaluation of handwritten answer sheets. It uses Artificial Intelligence to extract text from handwritten images and compares it against predefined model answers to automatically grade and allocate marks.

## Features

- **Easy File Upload**: Upload question files, predefined model answers (text or PDF), and handwritten answer sheets (images) all in one place.
- **Smart OCR Recognition**: Automatically extracts text from handwritten submissions using Optical Character Recognition (EasyOCR).
- **AI-Powered Evaluation**: Computes the semantic similarity between the extracted handwritten text and the predefined model answer using state-of-the-art Natural Language Processing (`sentence-transformers`).
- **Instant Results**: Instantly allocates marks based on the similarity score and presents the grading results through an interactive and beautiful React dashboard.

## Technology Stack

### Frontend
- **React.js**: For building the interactive user interface.
- **Axios**: For making API requests to the backend.
- **Recharts**: For displaying grading statistics.
- **CSS**: Custom responsive styling with glassmorphism design.

### Backend
- **Node.js & Express**: API server handling file uploads and application logic.
- **Multer**: Middleware for managing multipart/form-data (file uploads).
- **Mongoose / MongoDB**: Database connection for storing results (configurable).
- **PDF-Parse**: For extracting text from PDF model answers.

### Machine Learning & AI (Python Scripts)
- **EasyOCR**: For OCR and image processing.
- **Sentence-Transformers**: Uses the `paraphrase-MiniLM-L6-v2` model to perform deep semantic similarity checks via PyTorch.

## Installation & Setup

### Prerequisites
- [Node.js](https://nodejs.org/) (v14 or above)
- [Python](https://www.python.org/) (v3.7 or above)

### 1. Download the zip
Go to the code section and download the zip of the repository.
```
https://github.com/MananJain-cmd/Handwritten-Answer-Evaluator.git
```

### 2. Backend Setup
Navigate to the `backend` directory, install dependencies, and install the required Python packages.

```bash
cd backend
npm install

# Install Python dependencies
pip install easyocr sentence-transformers torch
```

Ensure your MongoDB connection string in `server.js` / `server1.js` is correct, or provide your own cluster URI.

Start the backend server:
```bash
npm run dev
# The server will run on http://localhost:5000
```

### 3. Frontend Setup
Navigate to the `frontend` directory and install the React dependencies.

```bash
cd ../frontend
npm install
```

Start the frontend development server:
```bash
npm start
# The app will open at http://localhost:3000
```

## How It Works
1. **Upload Phase**: The user uploads the handwritten answer sheet images alongside a model text/PDF.
2. **Recognition (OCR)**: The Node.js backend spawns `easyocr_extractor.py`, which uses EasyOCR to extract raw text from the images.
3. **Comparison (NLP)**: The extracted text and the predefined model text are passed to `similarity_calculator.py`. It computes a cosine similarity score using `sentence-transformers`.
4. **Grading & Results**: Marks are assigned based on the similarity score (out of 10), and the results are sent back to the React frontend to be visualized.

## License
This project is open-source and available under the MIT License.
