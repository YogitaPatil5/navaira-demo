import { BookOpen, Clock, Layers, GitBranch, TrendingUp, Eye, Cpu } from "lucide-react";
import type { CourseSyllabusData } from "@/types/course-syllabus";

export const projectBasedLearningCourse: CourseSyllabusData = {
  slug: "project-based-learning",
  title: "Project-Based Learning",
  metaTitle: "Project-Based Learning — Syllabus",
  metaDescription:
    "Project-Based Learning syllabus — a growing catalog of real Data Science, Machine Learning and Computer Vision builds, organized Beginner to Advanced. Billed monthly.",
  liveChip: "Live Cohort · Monthly",
  lead: "Guided, cohort-based builds across Data Science, Machine Learning and Computer Vision — organized Beginner to Advanced, so you always have a next real project to build.",
  heroStats: [
    { icon: Layers, label: "3 tracks: Beginner · Intermediate · Advanced" },
    { icon: BookOpen, label: "11 projects to start, growing monthly" },
    { icon: Clock, label: "Billed monthly — join, pause, or leave anytime" },
  ],
  overviewEyebrow: "Overview",
  overviewHeading: "A project catalog, not a fixed syllabus",
  overviewLeadBold:
    "Pick a project at your level, build it end-to-end with mentorship, then move to the next one — the catalog keeps growing every month.",
  overviewBody:
    "Unlike the other courses, this track isn't a fixed curriculum with a start and end date. It's a living catalog of real, production-style projects across Data Science, Machine Learning and Computer Vision, organized into Beginner, Intermediate and Advanced tiers. You choose projects that match your level and goals, build them with live mentorship, and walk away with portfolio pieces that prove you can ship — not just study.",
  overviewBullets: [
    {
      label: "Choose your own path:",
      body: "start wherever your current skill level is, and move up tiers as you complete projects.",
    },
    {
      label: "Real, not toy:",
      body: "every project mirrors a real-world use case — churn prediction, tumor detection, recommendation engines and more.",
    },
    {
      label: "Continuously updated:",
      body: "new projects are added to the catalog every month, so there's always a next build.",
    },
  ],
  learnPoints: [
    {
      icon: TrendingUp,
      title: "Classical ML Pipelines",
      description:
        "End-to-end classification and regression projects — churn prediction, risk scoring, loan approval — covering EDA through deployment.",
    },
    {
      icon: Eye,
      title: "Computer Vision",
      description:
        "Image classification and detection builds — facial emotion recognition, medical imaging, defect detection — using CNNs and transfer learning.",
    },
    {
      icon: Cpu,
      title: "Deep Learning & Explainability",
      description:
        "Tumor and disease detection projects with Explainable AI (Grad-CAM) so predictions are interpretable, not black-box.",
    },
    {
      icon: GitBranch,
      title: "MLOps & Production Practice",
      description:
        "Experiment tracking, CI/CD, and reproducible pipelines — the same practices used in real engineering teams, not notebook-only demos.",
    },
  ],
  modules: [
    {
      phase: "Beginner",
      num: "P1",
      title: "Telecom Customer Churn Prediction",
      topics: [
        "Full ML lifecycle from EDA to deployment",
        "Classification modeling on real telecom data",
        "Proactive retention strategy framing",
      ],
    },
    {
      phase: "Beginner",
      num: "P2",
      title: "Books Recommender System",
      topics: [
        "Collaborative filtering fundamentals",
        "Building a personalized recommendation engine",
        "Evaluating recommendation quality",
      ],
    },
    {
      phase: "Beginner",
      num: "P3",
      title: "Facial Emotion Detection System",
      topics: [
        "Computer vision fundamentals for facial analysis",
        "Classifying emotions from expressions",
        "Real-world applications in UX and security",
      ],
    },
    {
      phase: "Beginner",
      num: "P4",
      title: "Drinks Quality Prediction System",
      topics: [
        "Reproducible ML pipeline design",
        "Predicting quality from physicochemical data",
        "Modular, production-style project structure",
      ],
    },
    {
      phase: "Intermediate",
      num: "P5",
      title: "Predictive Modeling for Cancer Risk Assessment",
      topics: [
        "Handling class imbalance (SMOTE)",
        "Hyperparameter tuning for classification",
        "Risk-level prediction for early detection use cases",
      ],
    },
    {
      phase: "Intermediate",
      num: "P6",
      title: "End-to-End Tumor Detection with Explainable AI",
      topics: [
        "Medical image classification",
        "Grad-CAM heatmaps for model interpretability",
        "Production-grade MLOps pipeline",
      ],
    },
    {
      phase: "Intermediate",
      num: "P7",
      title: "Two-Stage Loan Approval & Valuation System",
      topics: [
        "Two-stage modeling: approval, then amount prediction",
        "Full lifecycle from notebook to modular code",
        "Config-driven deployment on Streamlit Cloud",
      ],
    },
    {
      phase: "Intermediate",
      num: "P8",
      title: "Regional Sales Performance Analysis (Power BI)",
      topics: [
        "Data cleaning and exploratory analysis",
        "Interactive dashboard design",
        "Stakeholder-ready, decision-driving insights",
      ],
    },
    {
      phase: "Advanced",
      num: "P9",
      title: "Solar Panel Defect Classification",
      topics: [
        "Image classification model architectures",
        "Hyperparameter optimization at scale",
        "Deployment as a live classification service",
      ],
    },
    {
      phase: "Advanced",
      num: "P10",
      title: "Kidney Tumor Identification System",
      topics: [
        "CNN-based detection from CT scans",
        "MLOps best practices for medical imaging",
        "Reducing radiologist workload with automation",
      ],
    },
    {
      phase: "Advanced",
      num: "P11",
      title: "Chest Disease Identification",
      topics: [
        "CT-scan classification with CNNs",
        "Experiment tracking and pipeline orchestration",
        "CI/CD for automated model deployment",
      ],
    },
  ],
  curriculumNote:
    "This catalog keeps growing. New Data Science, Machine Learning and Computer Vision projects are added every month — so there's always a next build waiting, even after you've completed everything listed today.",
  skills: [
    "Python",
    "scikit-learn",
    "TensorFlow / Keras",
    "Computer Vision (CNNs)",
    "Explainable AI (Grad-CAM)",
    "Power BI",
    "MLflow",
    "CI/CD for ML",
    "Streamlit Deployment",
  ],
  faqs: [
    {
      q: "Is this a fixed course with a start and end date?",
      a: "No — it's a monthly, ongoing catalog. You join, pick projects at your level, and build continuously. New projects are added regularly.",
    },
    {
      q: "Can I cancel or pause anytime?",
      a: "Yes. It's billed monthly with no long-term lock-in — join, pause, or leave whenever it suits you.",
    },
    {
      q: "Do I need to complete projects in order?",
      a: "No. Start at the tier that matches your current skill level — Beginner, Intermediate or Advanced — and move between tracks as you like.",
    },
    {
      q: "Will more projects be added over time?",
      a: "Yes — this is a living catalog. New Data Science, Machine Learning, and Computer Vision projects are added every month, and more categories (Generative AI, NLP, Data Engineering) are planned.",
    },
    {
      q: "Do I get mentorship on each project?",
      a: "Yes — every project is built with live guidance, not a self-paced video course.",
    },
    {
      q: "What do I walk away with?",
      a: "A portfolio of real, end-to-end builds — the same kind of work you'd show in an interview or use to demonstrate production-level skill.",
    },
  ],
  ctaHeading: "Ready to start building?",
  ctaBody:
    "Join this month's cohort and pick your first project — beginner to advanced, mentored end-to-end.",
};
