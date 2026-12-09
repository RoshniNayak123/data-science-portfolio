# Roshni Nayak — Python Portfolio (Flask + HTML/CSS & Streamlit)

This folder contains the complete **Python** version of Roshni Nayak's Data Science portfolio, built with **Flask + HTML/CSS/JavaScript** as well as a **Streamlit** alternative.

## Folder Structure

```text
python_portfolio/
├── app.py                  # Flask backend server
├── streamlit_app.py        # Streamlit portfolio alternative
├── requirements.txt        # Python packages
├── templates/
│   └── index.html          # Semantic HTML5 + Jinja2 template
└── static/
    ├── css/style.css       # Dark navy & purple-blue responsive styling
    ├── js/main.js          # Filters, modals, copy email, contact form
    ├── images/             # Portfolio visuals
    └── resume/             # Uploaded PDF resume
```

## Tech Stack

- **Backend / App:** Python, Flask, Streamlit
- **Frontend:** HTML, CSS, JavaScript
- **Portfolio Focus:** Python, Pandas, NumPy, Scikit-learn, Matplotlib, FastAPI, SQL/MySQL, Machine Learning, Generative AI, LLMs, Prompt Engineering, Embeddings, RAG

## Run Locally (Flask + HTML/CSS)

```bash
cd python_portfolio
pip install -r requirements.txt
python app.py
```

Open `http://127.0.0.1:5000` in your browser.

## Run Locally (Streamlit)

```bash
cd python_portfolio
pip install -r requirements.txt
streamlit run streamlit_app.py
```
