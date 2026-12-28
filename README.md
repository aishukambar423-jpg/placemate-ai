🚀 PlaceMate AI – Intelligent Campus Placement Assistant

An AI-powered campus placement platform that helps students explore placement opportunities, check company eligibility, prepare for interviews, and receive personalized career guidance.

PlaceMate AI combines structured placement data with AI-powered document search to provide accurate, context-aware answers to student queries.

🌟 Key Features
🤖 AI Placement Assistant – Ask placement-related questions in natural language.
🎯 Eligibility Checker – Check eligibility based on CGPA, branch, degree, and backlogs.
📄 Resume Analysis – Analyze resumes and identify skills and improvement areas.
💼 Placement Drive Explorer – Browse available company placement opportunities.
🧠 RAG-based Document Search – Retrieve answers from placement policies and documents.
🎤 Interview Preparation – Access interview questions and preparation resources.
📊 Student Dashboard – Track placement readiness and progress.
🔐 Admin Dashboard – Manage placement drives and student information.
🛠️ Technology Stack
Component	Technology
Frontend	Streamlit
Backend	Python
Database	SQLite
AI Model	Google Gemini
Vector Database	ChromaDB
Embeddings	Gemini Embeddings
Document Processing	PDF extraction
Configuration	Python dotenv
📂 Project Structure
text
placemate-ai/
│
├── app.py
├── config.py
├── verify_setup.py
├── requirements.txt
├── .env.example
├── .gitignore
│
├── database/
│   ├── __init__.py
│   ├── models.py
│   ├── db_session.py
│   └── seed_data.py
│
├── rag/
│   ├── __init__.py
│   ├── pdf_loader.py
│   ├── vector_store.py
│   ├── qa_chain.py
│   └── seed_docs.py
│
├── ui/
│   ├── __init__.py
│   ├── style.py
│   ├── chat_tab.py
│   ├── eligibility_tab.py
│   ├── resume_tab.py
│   ├── interview_tab.py
│   └── admin_tab.py
│
├── data/
│   └── placement.db
│
├── storage/
│   └── chroma/
│
├── sample_documents/
│   ├── placement_policy.pdf
│   └── interview_experience.pdf
│
└── .streamlit/
    ├── config.toml
    └── secrets.toml.example

⚙️ Installation and Setup
1. Clone the repository
bash
git clone <repository-url>
cd placemate-ai

2. Create a virtual environment
bash
python -m venv venv


Activate it:

Windows

bash
venv\Scripts\activate


Linux / macOS

bash
source venv/bin/activate

3. Install dependencies
bash
pip install -r requirements.txt

4. Configure environment variables

Create a .env file:

env
GEMINI_API_KEY=your_gemini_api_key


Get your API key from: https://aistudio.google.com/apikey

5. Run the application
bash
streamlit run app.py


Open the local URL displayed in your terminal.

🔄 How PlaceMate AI Works
Students enter their academic information.
The system retrieves relevant placement drive records.
The eligibility engine checks company requirements.
Students ask questions through the AI assistant.
The RAG pipeline retrieves relevant placement documents.
Gemini generates context-aware answers with source references.
🔒 Security
Store API keys in environment variables.
Keep .env out of version control.
Validate uploaded documents.
Implement role-based access for students and administrators.
Protect student records and personal information.
🚀 Future Enhancements
AI-powered resume scoring.
Voice-based mock interviews.
Personalized placement preparation roadmaps.
Real-time placement notifications.
Company-specific interview question generation.
Advanced placement analytics.
👨‍💻 Contribution

Contributions are welcome! Fork the repository, create a feature branch, and submit a pull request.

📄 License

Add your preferred open-source license here.
