"use client";

import { useState } from "react";

// ─────────────────────────────────────────────────────────────
// MOCK DATA
// Replace with real API response
// ─────────────────────────────────────────────────────────────

const MOCK_CANDIDATES = [
  {
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    score: 92,
    experience: "5 Years",
    recommendation: "Highly Recommended",
    status: "Pending",
    matchedSkills: ["React", "Node.js", "MongoDB", "Next.js"],
    missingSkills: ["AWS", "Docker"],
    summary:
      "Strong MERN stack developer with excellent backend architecture experience.",
  },
  {
    id: 2,
    name: "Alex Smith",
    email: "alex@example.com",
    score: 81,
    experience: "3 Years",
    recommendation: "Recommended",
    status: "Pending",
    matchedSkills: ["React", "Express.js"],
    missingSkills: ["Redis", "AWS"],
    summary:
      "Frontend-focused developer with decent backend understanding.",
  },
  {
    id: 3,
    name: "Rahul Sharma",
    email: "rahul@example.com",
    score: 67,
    experience: "2 Years",
    recommendation: "Average Fit",
    status: "Pending",
    matchedSkills: ["HTML", "CSS", "JavaScript"],
    missingSkills: ["Node.js", "MongoDB", "Docker"],
    summary:
      "Junior developer with limited backend and production experience.",
  },
];

// ─────────────────────────────────────────────────────────────
// SCORE BADGE
// ─────────────────────────────────────────────────────────────

function ScoreBadge({ score }) {
  let bg = "#FCEBEB";
  let color = "#A32D2D";

  if (score >= 85) {
    bg = "#EAF3DE";
    color = "#3B6D11";
  } else if (score >= 70) {
    bg = "#EEF6FF";
    color = "#185FA5";
  }

  return (
    <div
      style={{
        background: bg,
        color,
        padding: "6px 12px",
        borderRadius: 999,
        fontSize: 13,
        fontWeight: 600,
        width: "fit-content",
      }}
    >
      {score}% Match
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// SKILL CHIP
// ─────────────────────────────────────────────────────────────

function SkillChip({ text, type = "matched" }) {
  const style =
    type === "matched"
      ? {
          background: "#EAF3DE",
          color: "#3B6D11",
          border: "1px solid #C0DD97",
        }
      : {
          background: "#FCEBEB",
          color: "#A32D2D",
          border: "1px solid #F7C1C1",
        };

  return (
    <span
      style={{
        padding: "4px 10px",
        borderRadius: 999,
        fontSize: 12,
        fontWeight: 500,
        ...style,
      }}
    >
      {text}
    </span>
  );
}

// ─────────────────────────────────────────────────────────────
// CANDIDATE CARD
// ─────────────────────────────────────────────────────────────

function CandidateCard({ candidate, onStatusChange }) {
  return (
    <div
      style={{
        border: "1px solid #ECECEC",
        borderRadius: 16,
        padding: 20,
        background: "#fff",
      }}
    >
      {/* TOP */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          gap: 20,
          flexWrap: "wrap",
        }}
      >
        <div>
          <h3
            style={{
              margin: 0,
              fontSize: 20,
              color: "#111",
            }}
          >
            {candidate.name}
          </h3>

          <p
            style={{
              marginTop: 6,
              color: "#888",
              fontSize: 13,
            }}
          >
            {candidate.email}
          </p>
        </div>

        <ScoreBadge score={candidate.score} />
      </div>

      {/* INFO */}
      <div
        style={{
          display: "flex",
          gap: 30,
          marginTop: 18,
          flexWrap: "wrap",
        }}
      >
        <div>
          <p
            style={{
              margin: 0,
              fontSize: 11,
              color: "#999",
              textTransform: "uppercase",
            }}
          >
            Experience
          </p>

          <p
            style={{
              marginTop: 5,
              fontWeight: 600,
            }}
          >
            {candidate.experience}
          </p>
        </div>

        <div>
          <p
            style={{
              margin: 0,
              fontSize: 11,
              color: "#999",
              textTransform: "uppercase",
            }}
          >
            Recommendation
          </p>

          <p
            style={{
              marginTop: 5,
              fontWeight: 600,
              color:
                candidate.score >= 85
                  ? "#3B6D11"
                  : candidate.score >= 70
                  ? "#185FA5"
                  : "#A32D2D",
            }}
          >
            {candidate.recommendation}
          </p>
        </div>

        <div>
          <p
            style={{
              margin: 0,
              fontSize: 11,
              color: "#999",
              textTransform: "uppercase",
            }}
          >
            Status
          </p>

          <p
            style={{
              marginTop: 5,
              fontWeight: 600,
            }}
          >
            {candidate.status}
          </p>
        </div>
      </div>

      {/* SUMMARY */}
      <div style={{ marginTop: 20 }}>
        <p
          style={{
            marginBottom: 8,
            fontSize: 12,
            textTransform: "uppercase",
            color: "#999",
          }}
        >
          AI Summary
        </p>

        <p
          style={{
            margin: 0,
            lineHeight: 1.7,
            color: "#444",
            fontSize: 14,
          }}
        >
          {candidate.summary}
        </p>
      </div>

      {/* SKILLS */}
      <div style={{ marginTop: 24 }}>
        <p
          style={{
            marginBottom: 10,
            fontSize: 12,
            textTransform: "uppercase",
            color: "#999",
          }}
        >
          Matched Skills
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          {candidate.matchedSkills.map((skill) => (
            <SkillChip key={skill} text={skill} />
          ))}
        </div>
      </div>

      {/* MISSING */}
      <div style={{ marginTop: 24 }}>
        <p
          style={{
            marginBottom: 10,
            fontSize: 12,
            textTransform: "uppercase",
            color: "#999",
          }}
        >
          Missing Skills
        </p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: 8,
          }}
        >
          {candidate.missingSkills.map((skill) => (
            <SkillChip key={skill} text={skill} type="missing" />
          ))}
        </div>
      </div>

      {/* ACTIONS */}
      <div
        style={{
          display: "flex",
          gap: 12,
          marginTop: 28,
          flexWrap: "wrap",
        }}
      >
        <button
          onClick={() => onStatusChange(candidate.id, "Shortlisted")}
          style={{
            border: "none",
            background: "#111",
            color: "#fff",
            padding: "10px 18px",
            borderRadius: 10,
            cursor: "pointer",
            fontWeight: 500,
          }}
        >
          Shortlist
        </button>

        <button
          onClick={() => onStatusChange(candidate.id, "Rejected")}
          style={{
            border: "1px solid #ddd",
            background: "#fff",
            color: "#444",
            padding: "10px 18px",
            borderRadius: 10,
            cursor: "pointer",
            fontWeight: 500,
          }}
        >
          Reject
        </button>

        <button
          style={{
            border: "1px solid #ddd",
            background: "#fff",
            color: "#444",
            padding: "10px 18px",
            borderRadius: 10,
            cursor: "pointer",
            fontWeight: 500,
          }}
        >
          View Resume
        </button>
      </div>
    </div>
  );
}

// ─────────────────────────────────────────────────────────────
// MAIN PAGE
// ─────────────────────────────────────────────────────────────

export default function ResumeAnalyzerPage() {
  const [jd, setJd] = useState("");
  const [files, setFiles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [candidates, setCandidates] = useState([]);

  // ───────────────────────────────────────────────────────────
  // HANDLE FILES
  // ───────────────────────────────────────────────────────────

  const handleFiles = (selectedFiles) => {
    const fileArray = Array.from(selectedFiles);
    setFiles(fileArray);
  };

  // ───────────────────────────────────────────────────────────
  // ANALYZE
  // ───────────────────────────────────────────────────────────

  const handleAnalyze = async () => {
    if (!jd.trim()) {
      alert("Please enter Job Description");
      return;
    }

    if (files.length === 0) {
      alert("Please upload resumes");
      return;
    }

    setLoading(true);

    // -------------------------------------------------------
    // REAL API INTEGRATION
    // -------------------------------------------------------

    // const formData = new FormData();

    // files.forEach((file) => {
    //   formData.append("resumes", file);
    // });

    // formData.append("jd", jd);

    // const response = await fetch("/api/resume/analyze", {
    //   method: "POST",
    //   body: formData,
    // });

    // const result = await response.json();

    // setCandidates(result);

    // -------------------------------------------------------
    // MOCK DELAY
    // -------------------------------------------------------

    await new Promise((resolve) => setTimeout(resolve, 2000));

    setCandidates(MOCK_CANDIDATES);

    setLoading(false);
  };

  // ───────────────────────────────────────────────────────────
  // STATUS UPDATE
  // ───────────────────────────────────────────────────────────

  const handleStatusChange = (id, status) => {
    setCandidates((prev) =>
      prev.map((candidate) =>
        candidate.id === id
          ? { ...candidate, status }
          : candidate
      )
    );
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#FAFAFA",
        padding: "40px 20px",
        fontFamily:
          "'DM Sans', -apple-system, BlinkMacSystemFont, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
        }}
      >
        {/* HEADER */}

        <div
          style={{
            marginBottom: 30,
          }}
        >
          <h1
            style={{
              margin: 0,
              fontSize: 36,
              color: "#111",
            }}
          >
            HRMS Resume Analyzer
          </h1>

          <p
            style={{
              marginTop: 10,
              color: "#777",
              fontSize: 15,
            }}
          >
            Upload resumes and match candidates against job descriptions
            using AI.
          </p>
        </div>

        {/* JOB DESCRIPTION */}

        <div
          style={{
            background: "#fff",
            border: "1px solid #ECECEC",
            borderRadius: 18,
            padding: 24,
            marginBottom: 24,
          }}
        >
          <h2
            style={{
              marginTop: 0,
              fontSize: 20,
            }}
          >
            Job Description
          </h2>

          <textarea
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            placeholder="Paste job description here..."
            style={{
              width: "100%",
              minHeight: 180,
              resize: "vertical",
              border: "1px solid #ddd",
              borderRadius: 12,
              padding: 16,
              fontSize: 14,
              outline: "none",
              marginTop: 16,
            }}
          />
        </div>

        {/* UPLOAD */}

        <div
          style={{
            background: "#fff",
            border: "1px solid #ECECEC",
            borderRadius: 18,
            padding: 24,
            marginBottom: 24,
          }}
        >
          <h2
            style={{
              marginTop: 0,
              fontSize: 20,
            }}
          >
            Upload Resumes
          </h2>

          <label
            style={{
              display: "block",
              border: "2px dashed #ccc",
              borderRadius: 16,
              padding: "50px 20px",
              textAlign: "center",
              cursor: "pointer",
              marginTop: 20,
              background: "#FAFAFA",
            }}
          >
            <input
              type="file"
              multiple
              accept=".pdf,.doc,.docx"
              style={{ display: "none" }}
              onChange={(e) => handleFiles(e.target.files)}
            />

            <div
              style={{
                fontSize: 50,
              }}
            >
              📄
            </div>

            <p
              style={{
                fontSize: 16,
                fontWeight: 600,
                marginTop: 12,
              }}
            >
              Upload Multiple Resumes
            </p>

            <p
              style={{
                color: "#777",
                marginTop: 8,
                fontSize: 14,
              }}
            >
              PDF, DOC, DOCX supported
            </p>
          </label>

          {/* FILE LIST */}

          {files.length > 0 && (
            <div
              style={{
                marginTop: 20,
              }}
            >
              <p
                style={{
                  fontWeight: 600,
                  marginBottom: 12,
                }}
              >
                Uploaded Files ({files.length})
              </p>

              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
                }}
              >
                {files.map((file, index) => (
                  <div
                    key={index}
                    style={{
                      padding: "10px 14px",
                      background: "#F7F7F7",
                      borderRadius: 10,
                      fontSize: 14,
                    }}
                  >
                    {file.name}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* BUTTON */}

          <button
            onClick={handleAnalyze}
            disabled={loading}
            style={{
              marginTop: 24,
              border: "none",
              background: "#111",
              color: "#fff",
              padding: "14px 22px",
              borderRadius: 12,
              cursor: "pointer",
              fontWeight: 600,
              fontSize: 14,
            }}
          >
            {loading
              ? `Analyzing ${files.length} Resume(s)...`
              : "Analyze Resumes"}
          </button>
        </div>

        {/* LOADING */}

        {loading && (
          <div
            style={{
              textAlign: "center",
              padding: 60,
            }}
          >
            <div
              style={{
                width: 50,
                height: 50,
                border: "3px solid #ddd",
                borderTopColor: "#111",
                borderRadius: "50%",
                margin: "0 auto",
                animation: "spin 1s linear infinite",
              }}
            />

            <p
              style={{
                marginTop: 20,
                color: "#777",
              }}
            >
              AI is analyzing resumes...
            </p>

            <style>
              {`
                @keyframes spin {
                  to {
                    transform: rotate(360deg);
                  }
                }
              `}
            </style>
          </div>
        )}

        {/* RESULTS */}

        {!loading && candidates.length > 0 && (
          <div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 24,
                flexWrap: "wrap",
                gap: 12,
              }}
            >
              <h2
                style={{
                  margin: 0,
                  fontSize: 28,
                }}
              >
                Candidate Rankings
              </h2>

              <div
                style={{
                  background: "#fff",
                  padding: "10px 16px",
                  borderRadius: 10,
                  border: "1px solid #ECECEC",
                  fontSize: 14,
                  fontWeight: 600,
                }}
              >
                {candidates.length} Candidates Analyzed
              </div>
            </div>

            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              {candidates.map((candidate) => (
                <CandidateCard
                  key={candidate.id}
                  candidate={candidate}
                  onStatusChange={handleStatusChange}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}