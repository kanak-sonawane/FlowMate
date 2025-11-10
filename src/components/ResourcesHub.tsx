"use client";
import { useState } from "react";
import { useTheme } from "../utils/ThemeContext";

type Resource = {
  title: string;
  description: string;
  type: "article" | "video" | "download" | "tool" | "external";
  url?: string;
  category: string;
};

const resources: Resource[] = [
  {
    title: "Polycystic Ovary Syndrome (PCOS) — WHO",
    description:
      "WHO factsheet on PCOS: causes, symptoms (including irregular periods), and recommended management.",
    type: "article",
    url: "https://www.who.int/news-room/fact-sheets/detail/polycystic-ovary-syndrome",
    category: "PCOS / PCOD",
  },
  {
    title: "PCOS — Diagnosis & Treatment (Mayo Clinic)",
    description:
      "Authoritative overview of PCOS symptoms, diagnosis, and treatment options from Mayo Clinic.",
    type: "article",
    url: "https://www.mayoclinic.org/diseases-conditions/pcos/diagnosis-treatment/drc-20353443",
    category: "PCOS / PCOD",
  },
  {
    title: "Periods (NHS UK)",
    description:
      "Clear, patient-friendly guide to menstrual cycles, normal patterns, and when to seek help.",
    type: "article",
    url: "https://www.nhs.uk/conditions/periods/",
    category: "Menstrual Health",
  },
  {
    title: "Menstrual Cycle — Overview (Cleveland Clinic)",
    description:
      "Clinical overview of the menstrual cycle phases, normal ranges, and when cycles are irregular.",
    type: "article",
    url: "https://my.clevelandclinic.org/health/articles/10132-menstrual-cycle",
    category: "Menstrual Health",
  },
  {
    title: "Menstrual Cycle — Overview (Johns Hopkins Medicine)",
    description:
      "Explanation of the menstrual cycle phases, what’s normal, and common cycle-related concerns.",
    type: "article",
    url: "https://www.hopkinsmedicine.org/health/wellness-and-prevention/menstrual-cycle-an-overview",
    category: "Menstrual Health",
  },
  {
    title: "PCOS & Related Health (CDC overview)",
    description:
      "CDC information about PCOS and related health concerns (focus: menstrual irregularities & management).",
    type: "article",
    url: "https://www.cdc.gov/diabetes/risk-factors/pcos-polycystic-ovary-syndrome.html",
    category: "PCOS / PCOD",
  },
  {
    title: "Menstrual Hygiene & Education (UNICEF)",
    description:
      "UNICEF resources on menstrual health and hygiene, education and global programs (non-commercial).",
    type: "article",
    url: "https://www.unicef.org/wash/menstrual-hygiene",
    category: "Education",
  },
  {
    title: "Period / Menstrual Cycle Tracker (Vertex42)",
    description:
      "Free downloadable period tracker templates (Excel / printable) to log cycle length and flow.",
    type: "tool",
    url: "https://www.vertex42.com/calendars/menstrual-cycle-calendar.html",
    category: "Tools",
  },
  {
    title: "Understanding Irregular Periods (Johns Hopkins)",
    description:
      "What causes irregular periods and when to consult a healthcare provider — symptoms focused.",
    type: "article",
    url: "https://www.hopkinsmedicine.org/health/conditions-and-diseases/irregular-periods",
    category: "Menstrual Health",
  },
];

const categories = [
  "All",
  "PCOS / PCOD",
  "Menstrual Health",
  "Tools",
  "Education",
];

const themeStyles = {
  pink: {
    primary: "bg-pink-500",
    secondary: "bg-pink-100",
    text: "text-pink-600",
    border: "border-pink-200",
    hover: "hover:bg-pink-50",
  },
  lavender: {
    primary: "bg-purple-500",
    secondary: "bg-purple-100",
    text: "text-purple-600",
    border: "border-purple-200",
    hover: "hover:bg-purple-50",
  },
  red: {
    primary: "bg-red-500",
    secondary: "bg-red-100",
    text: "text-red-600",
    border: "border-red-200",
    hover: "hover:bg-red-50",
  },
};

const getResourceIcon = (type: string) => {
  switch (type) {
    case "article":
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      );
    case "video":
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1.586a1 1 0 01.707.293L12 11l.707-.707A1 1 0 0113.414 10H15M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case "download":
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      );
    case "tool":
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
    case "external":
      return (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
        </svg>
      );
    default:
      return null;
  }
};

export default function ResourcesHub() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const { theme } = useTheme();
  const styles = themeStyles[theme as keyof typeof themeStyles] || themeStyles.pink;

  const filteredResources = resources.filter((resource) => {
    const matchesCategory = selectedCategory === "All" || resource.category === selectedCategory;
    const matchesSearch =
      resource.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleVisit = (url?: string) => {
    if (url) {
      window.open(url, "_blank");
    } else {
      alert("Link not available.");
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto">
      {/* Header */}
      <div className="text-center mb-12">
        <div className={`inline-flex items-center justify-center w-16 h-16 ${styles.primary} rounded-full mb-4`}>
          <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
          </svg>
        </div>
        <h1 className={`text-4xl font-bold ${styles.text} mb-2`}>Resource Library</h1>
        <p className="text-gray-600 text-lg">Trusted articles, tools, and links for menstrual health & PCOS</p>
      </div>

      {/* Search + Filter */}
      <div className="mb-8 space-y-4">
        <div className="max-w-md mx-auto">
          <input
            type="text"
            placeholder="Search resources..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-current bg-white shadow-sm"
          />
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                selectedCategory === category
                  ? `${styles.primary} text-white shadow-md`
                  : `bg-white ${styles.text} border ${styles.border} ${styles.hover}`
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Resource Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredResources.map((resource, index) => (
          <div key={index} className="bg-white rounded-xl shadow-md border border-gray-100 hover:shadow-lg transition-all duration-200 overflow-hidden group">
            <div className="p-6">
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2 ${styles.secondary} rounded-lg`}>
                  <div className={styles.text}>{getResourceIcon(resource.type)}</div>
                </div>
                <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{resource.type.toUpperCase()}</span>
              </div>

              <h3 className="font-bold text-lg text-gray-900 mb-2 group-hover:text-current transition-colors">{resource.title}</h3>

              <p className="text-gray-600 text-sm leading-relaxed mb-4">{resource.description}</p>

              <div className="flex items-center justify-between">
                <span className={`text-xs font-medium ${styles.text} bg-current bg-opacity-10 px-2 py-1 rounded`}>{resource.category}</span>

                <button onClick={() => handleVisit(resource.url)} className={`flex items-center gap-1 text-sm font-medium ${styles.text} hover:underline`}>
                  Visit
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* No Results */}
      {filteredResources.length === 0 && (
        <div className="text-center py-12">
          <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-700 mb-2">No resources found</h3>
          <p className="text-gray-500">Try adjusting your search terms or category filter</p>
        </div>
      )}

      {/* Stats */}
      <div className="mt-12 text-center text-gray-500 text-sm">Showing {filteredResources.length} of {resources.length} resources</div>
    </div>
  );
}
