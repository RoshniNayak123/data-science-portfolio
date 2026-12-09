import os
import streamlit as st

st.set_page_config(
    page_title="Roshni Nayak — Data Science & Python Portfolio",
    layout="wide",
    initial_sidebar_state="collapsed",
)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
RESUME_PATH = os.path.join(BASE_DIR, "static", "resume", "Roshni_Nayak_SDE_Resume_469a65c6.pdf")
IMAGES_DIR = os.path.join(BASE_DIR, "static", "images")

st.markdown(
    """
    <style>
      .stApp {
        background-color: #050811;
        color: #f1f5f9;
      }
      .portfolio-card {
        background-color: #0b1020;
        border: 1px solid rgba(148, 163, 184, 0.18);
        border-radius: 14px;
        padding: 1.25rem;
        margin-bottom: 1rem;
      }
      .gradient-name {
        background: linear-gradient(90deg, #ffffff, #c7d2fe);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        font-size: 2.75rem;
        font-weight: 800;
        margin: 0.25rem 0 0.75rem 0;
      }
      .kicker {
        color: #a5b4fc;
        font-size: 0.95rem;
        font-weight: 600;
      }
      .muted {
        color: #94a3b8;
        font-size: 0.9rem;
      }
    </style>
    """,
    unsafe_allow_html=True,
)

# Hero Section
col_left, col_right = st.columns([7, 5], gap="large")
with col_left:
    st.markdown('<p class="kicker">Data Science Fresher | Machine Learning | Generative AI</p>', unsafe_allow_html=True)
    st.markdown('<h1 class="gradient-name">Roshni Nayak</h1>', unsafe_allow_html=True)
    st.write(
        "I am a Computer Science graduate passionate about Data Science, Machine Learning "
        "and Generative AI. I enjoy working with data, building machine learning models "
        "and exploring AI-powered solutions."
    )

    btn_col1, btn_col2 = st.columns([1, 2])
    with btn_col1:
        if os.path.exists(RESUME_PATH):
            with open(RESUME_PATH, "rb") as pdf_file:
                st.download_button(
                    label="Download Resume (PDF)",
                    data=pdf_file.read(),
                    file_name="Roshni_Nayak_Resume.pdf",
                    mime="application/pdf",
                    type="primary",
                )

with col_right:
    hero_img = os.path.join(IMAGES_DIR, "hero_neural_topology_1796828682751.jpg")
    if os.path.exists(hero_img):
        st.image(hero_img, use_container_width=True)

st.divider()

# About & Education
st.subheader("About Me & Education")
about_c1, about_c2 = st.columns(2, gap="large")
with about_c1:
    st.markdown(
        """
        <div class="portfolio-card">
          <div class="kicker">Bachelor of Technology (B.Tech), Computer Science and Engineering</div>
          <p style="margin-top:0.5rem;">Chameli Devi Group of Institutions, Indore</p>
          <p class="muted">2022–2026 · CGPA: 7.86 / 10</p>
        </div>
        """,
        unsafe_allow_html=True,
    )
with about_c2:
    st.markdown(
        """
        <div class="portfolio-card">
          <div class="kicker">Training & Secondary Education</div>
          <p style="margin-top:0.5rem;"><strong>Python with Machine Learning Training Program</strong> — CDGI, Indore (March 2025 – April 2025)</p>
          <p class="muted">Class XII, MP Board · Govt. Higher Secondary School, Bangarda, Khargone (2022 · 74%)</p>
        </div>
        """,
        unsafe_allow_html=True,
    )

st.divider()

# Skills Section
st.subheader("Skills & Capabilities")
skills_by_group = {
    "Python & Libraries": [
        ("Python", "Core Language & OOP"),
        ("Pandas", "Data Manipulation"),
        ("NumPy", "Numerical Computing"),
        ("Scikit-learn", "ML Model Pipelines"),
        ("Matplotlib", "Data Visualization"),
        ("Streamlit", "Interactive Python UI"),
        ("FastAPI", "Python REST APIs"),
        ("Flask", "Python Web Backends"),
        ("Git & GitHub", "Version Control"),
    ],
    "ML & Data Science": [
        ("Machine Learning", "Supervised & Unsupervised"),
        ("Data Analysis", "Exploratory Insights"),
        ("Statistics", "Inferential Foundations"),
        ("Probability", "Stochastic Reasoning"),
        ("K-Means Clustering", "Customer Segmentation"),
        ("PCA", "Dimensionality Reduction"),
        ("Feature Scaling", "Data Preprocessing"),
        ("SQL & MySQL", "Relational Queries & DBMS"),
    ],
    "Generative AI": [
        ("Generative AI", "AI-Powered Solutions"),
        ("LLMs", "Large Language Models"),
        ("Prompt Engineering", "Structured Prompting"),
        ("Embeddings", "Vector Representations"),
        ("RAG", "Retrieval-Augmented Generation"),
    ],
}

selected_group = st.radio(
    "Filter Skills",
    ["All", "Python & Libraries", "ML & Data Science", "Generative AI"],
    horizontal=True,
    label_visibility="collapsed",
)

displayed_skills = (
    [(name, focus, grp) for grp, items in skills_by_group.items() for name, focus in items]
    if selected_group == "All"
    else [(name, focus, selected_group) for name, focus in skills_by_group[selected_group]]
)

skill_cols = st.columns(4)
for idx, (name, focus, grp) in enumerate(displayed_skills):
    with skill_cols[idx % 4]:
        st.markdown(
            f"""
            <div class="portfolio-card">
              <strong>{name}</strong>
              <div class="muted" style="margin-top:0.35rem;">{focus} · {grp}</div>
            </div>
            """,
            unsafe_allow_html=True,
        )

st.divider()

# Projects Section
st.subheader("Projects")
proj_cols = st.columns(3, gap="medium")

projects = [
    {
        "title": "Customer Segmentation",
        "status": "Completed",
        "tech": "Python · Pandas · NumPy · Scikit-learn · Matplotlib · K-Means · PCA",
        "desc": "Machine learning project built to group customers based on purchasing-related features using feature scaling, PCA, and K-Means clustering.",
        "img": "project_customer_clusters_1796828684445.jpg",
    },
    {
        "title": "Bank Management System",
        "status": "Completed",
        "tech": "Python · Streamlit · JSON",
        "desc": "Python-based banking application with a Streamlit user interface supporting account creation, deposits, withdrawals, updates, deletion, and JSON storage.",
        "img": "project_bank_ledger_1796828683008.jpg",
    },
    {
        "title": "AI Resume Analyzer",
        "status": "Upcoming",
        "tech": "Python · FastAPI · MySQL",
        "desc": "Upcoming AI-driven resume analysis platform architected with FastAPI and MySQL for resume parsing and structured candidate evaluation.",
        "img": "project_ai_analyzer_1796828682347.jpg",
    },
]

for col, proj in zip(proj_cols, projects):
    with col:
        img_path = os.path.join(IMAGES_DIR, proj["img"])
        if os.path.exists(img_path):
            st.image(img_path, use_container_width=True)
        st.markdown(f"**{proj['title']}**  \n`{proj['status']}`")
        st.write(proj["desc"])
        st.caption(proj["tech"])
        st.link_button("View on GitHub", "https://github.com/Roshni123-gif")

st.divider()

# Experience & Contact
exp_col, contact_col = st.columns(2, gap="large")
with exp_col:
    st.subheader("Experience")
    st.markdown(
        """
        <div class="portfolio-card">
          <div class="kicker">Python Developer Intern — InfoTact Solutions</div>
          <p class="muted">July 2026 – October 2026</p>
          <ul>
            <li>Developed and worked on Python-based software tasks using programming fundamentals and object-oriented concepts.</li>
            <li>Used Python libraries including Pandas and NumPy in project-related tasks.</li>
            <li>Practiced version control and collaborative workflows using Git and GitHub.</li>
            <li>Debugged code and worked with team members to complete assigned project deliverables.</li>
          </ul>
        </div>
        """,
        unsafe_allow_html=True,
    )

with contact_col:
    st.subheader("Contact")
    st.markdown(
        """
        <div class="portfolio-card">
          <p><strong>Email:</strong> rn7142462@gmail.com</p>
          <p><strong>Phone:</strong> +91 9343155610</p>
          <p><strong>Location:</strong> Indore, Madhya Pradesh</p>
          <p><strong>LinkedIn:</strong> <a href="https://www.linkedin.com/in/roshni-nayak-543885270/" target="_blank">roshni-nayak-543885270</a></p>
          <p><strong>GitHub:</strong> <a href="https://github.com/Roshni123-gif" target="_blank">github.com/Roshni123-gif</a></p>
        </div>
        """,
        unsafe_allow_html=True,
    )
