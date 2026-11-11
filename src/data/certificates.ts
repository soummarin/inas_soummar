// Single source of truth for all certificates.
// All certificate files are hosted locally in /public/certificates/
// Set `featured: true` + `featuredOrder` to control the 3 shown on the home page.
// Set `isPriority: true` for the top-tier certificates shown before "Show more" on /certificates.

export type Certificate = {
  id: string;
  title: string;
  issuer: string;
  fileUrl: string;
  driveUrl: string; // alias for backward compatibility
  featured: boolean;
  featuredOrder?: number;
  isPriority: boolean;
  priorityOrder: number;
};

export const CERTIFICATES: Certificate[] = [
  // ─── Priority Tier (AI & Core ML) ───
  {
    id: "cv-kaggle",
    title: "Computer Vision",
    issuer: "Kaggle",
    fileUrl: "/certificates/computer-vision-kaggle.png",
    driveUrl: "/certificates/computer-vision-kaggle.png",
    featured: true,
    featuredOrder: 1,
    isPriority: true,
    priorityOrder: 1,
  },
  {
    id: "ml-explainability-kaggle",
    title: "Machine Learning Explainability",
    issuer: "Kaggle",
    fileUrl: "/certificates/machine-learning-explainability-kaggle.png",
    driveUrl: "/certificates/machine-learning-explainability-kaggle.png",
    featured: true,
    featuredOrder: 2,
    isPriority: true,
    priorityOrder: 2,
  },
  {
    id: "elements-of-ai",
    title: "Elements of AI",
    issuer: "University of Helsinki & MinnaLearn",
    fileUrl: "/certificates/elements-of-ai-helsinki.pdf",
    driveUrl: "/certificates/elements-of-ai-helsinki.pdf",
    featured: false,
    isPriority: true,
    priorityOrder: 3,
  },
  {
    id: "advanced-classification-ibm",
    title: "Advanced Classification using Machine Learning in Healthcare",
    issuer: "IBM / Cognitive Class",
    fileUrl: "/certificates/advanced-ml-healthcare-ibm.pdf",
    driveUrl: "/certificates/advanced-ml-healthcare-ibm.pdf",
    featured: false,
    isPriority: true,
    priorityOrder: 4,
  },
  {
    id: "dataviz-kaggle",
    title: "Data Visualization",
    issuer: "Kaggle",
    fileUrl: "/certificates/data-visualization-kaggle.png",
    driveUrl: "/certificates/data-visualization-kaggle.png",
    featured: true,
    featuredOrder: 3,
    isPriority: true,
    priorityOrder: 5,
  },

  // ─── Secondary Tier (revealed on "Show more") ───
  {
    id: "data-cleaning-kaggle",
    title: "Data Cleaning",
    issuer: "Kaggle",
    fileUrl: "/certificates/data-cleaning-kaggle.png",
    driveUrl: "/certificates/data-cleaning-kaggle.png",
    featured: false,
    isPriority: false,
    priorityOrder: 6,
  },
  {
    id: "python-data-science-ibm",
    title: "Python 101 for Data Science",
    issuer: "IBM / Cognitive Class",
    fileUrl: "/certificates/python-101-data-science-ibm.pdf",
    driveUrl: "/certificates/python-101-data-science-ibm.pdf",
    featured: false,
    isPriority: false,
    priorityOrder: 7,
  },
  {
    id: "ds101-ibm",
    title: "Data Science 101",
    issuer: "IBM / Cognitive Class",
    fileUrl: "/certificates/data-science-101-ibm.pdf",
    driveUrl: "/certificates/data-science-101-ibm.pdf",
    featured: false,
    isPriority: false,
    priorityOrder: 8,
  },
  {
    id: "spark-fundamentals-2-ibm",
    title: "Spark Fundamentals II",
    issuer: "IBM / Cognitive Class",
    fileUrl: "/certificates/spark-fundamentals-2-ibm.pdf",
    driveUrl: "/certificates/spark-fundamentals-2-ibm.pdf",
    featured: false,
    isPriority: false,
    priorityOrder: 9,
  },
  {
    id: "spark-fundamentals-1-ibm",
    title: "Spark Fundamentals I",
    issuer: "BigDataUniversity / Cognitive Class",
    fileUrl: "/certificates/spark-fundamentals-1-ibm.pdf",
    driveUrl: "/certificates/spark-fundamentals-1-ibm.pdf",
    featured: false,
    isPriority: false,
    priorityOrder: 10,
  },
];

export const FEATURED_CERTS = CERTIFICATES.filter((c) => c.featured).sort(
  (a, b) => (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99),
);
