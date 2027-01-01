import { useEffect, useState } from "react";
import axios from "axios";
import {
  ShieldCheck, LayoutDashboard, FileSearch, Upload,
  History, Settings, Search, Bell, LockKeyhole,
  CheckCircle2, AlertTriangle, FileText, Menu, X,
  CloudUpload, Clock3, Folder, RefreshCw, LoaderCircle
} from "lucide-react";
import "./App.css";

const API = "https://tracevault-vquy.onrender.com/api";

function App() {
  const [active, setActive] = useState("Overview");
  const [menuOpen, setMenuOpen] = useState(false);
  const [records, setRecords] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [verification, setVerification] = useState({});
  const [search, setSearch] = useState("");
  const [processingMessage, setProcessingMessage] = useState("");

  const fetchEvidence = async () => {
    try {
      const response = await axios.get(`${API}/evidence`);
      setRecords(response.data);
      setError("");
    } catch {
      setError("Backend connection failed. Please start your server.");
    }
  };

  useEffect(() => {
    fetchEvidence();
  }, []);

  const uploadEvidence = async (event) => {
    event.preventDefault();

    if (!selectedFile) {
      setError("Please select a file first.");
      return;
    }

    setLoading(true);
    setError("");
    setMessage("");
    setProcessingMessage(
      "Uploading evidence and calculating SHA-256 hash..."
    );

    const formData = new FormData();
    formData.append("evidence", selectedFile);

    try {
      const response = await axios.post(
        `${API}/evidence/upload`,
        formData
      );

      setMessage(response.data.message || "Evidence uploaded successfully.");
      setSelectedFile(null);
      event.target.reset();

      await fetchEvidence();
      setActive("Evidence Vault");
    } catch (err) {
      setError(
        err.response?.data?.message || "Upload failed. Please try again."
      );
    } finally {
      setLoading(false);
      setProcessingMessage("");
    }
  };

  const verifyEvidence = async (id) => {
    setVerification(prev => ({
      ...prev,
      [id]: { loading: true }
    }));

    setError("");
    setMessage("");
    setProcessingMessage(
      "Recalculating SHA-256 and comparing file integrity..."
    );

    try {
      const response = await axios.get(
        `${API}/evidence/${id}/verify`
      );

      setVerification(prev => ({
        ...prev,
        [id]: {
          loading: false,
          result: response.data
        }
      }));
    } catch (err) {
      setVerification(prev => ({
        ...prev,
        [id]: {
          loading: false,
          error:
            err.response?.data?.message || "Verification failed."
        }
      }));
    } finally {
      setProcessingMessage("");
    }
  };

  const navItems = [
    { name: "Overview", icon: LayoutDashboard },
    { name: "Evidence Vault", icon: FileSearch },
    { name: "Upload Evidence", icon: CloudUpload },
    { name: "Audit History", icon: History },
    { name: "Settings", icon: Settings }
  ];

  const formatSize = (bytes) => {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024)
      return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  };

  const dateFormat = (date) =>
    new Date(date).toLocaleString();

  const filteredRecords = records.filter(record =>
    record.originalName.toLowerCase().includes(search.toLowerCase())
  );

  const verifiedCount = records.filter(
    record => verification[record.id]?.result?.isValid === true
  ).length;

  return (
    <div className="app-shell">

      {/* SIDEBAR */}
      <aside className={`sidebar ${menuOpen ? "open" : ""}`}>

        <div className="brand">
          <div className="brand-icon">
            <ShieldCheck size={28} />
          </div>

          <div>
            <h2>TraceVault</h2>
            <span>Evidence Integrity Platform</span>
          </div>

          <button
            className="close-menu"
            onClick={() => setMenuOpen(false)}
          >
            <X size={20} />
          </button>
        </div>

        <p className="nav-label">WORKSPACE</p>

        <nav className="navigation">
          {navItems.map(item => {
            const Icon = item.icon;

            return (
              <button
                key={item.name}
                className={`nav-item ${
                  active === item.name ? "active" : ""
                }`}
                onClick={() => {
                  setActive(item.name);
                  setMessage("");
                  setError("");
                  setProcessingMessage("");
                  setMenuOpen(false);
                }}
              >
                <Icon size={20} />
                <span>{item.name}</span>
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">

          <div className="security-card">
            <div className="security-heading">
              <div className="security-icon">
                <ShieldCheck size={25} />
              </div>

              <div>
                <strong>Security Status</strong>
                <span className="secure-text">SHA-256 enabled</span>
              </div>
            </div>

            <div className="security-line">
              <span />
            </div>

            <div className="security-footer">
              <span>Integrity checks</span>
              <span>Available</span>
            </div>
          </div>

          <div className="profile">
            <div className="avatar">SA</div>
            <div>
              <strong>System Admin</strong>
              <span>Administrator</span>
              <small><i /> Online</small>
            </div>
          </div>

        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">

        <header className="topbar">

          <button
            className="menu-button"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Menu size={22} />
          </button>

          <div className="breadcrumb">
            <span>Workspace</span>
            <span className="slash">/</span>
            <strong>{active}</strong>
          </div>

          <div className="top-actions">

            <div className="search-box">
              <input
                type="text"
                placeholder="Search evidence..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
              <Search size={19} />
            </div>

            <button
              className="icon-button"
              title="Refresh records"
              onClick={fetchEvidence}
            >
              <RefreshCw size={19} />
            </button>

            <button className="icon-button" title="Notifications">
              <Bell size={20} />
              <span className="notification-dot" />
            </button>

            <div className="top-avatar">SA</div>
          </div>
        </header>

        <section className="page-content">

          {/* PAGE HEADING */}
          <div className="welcome">
            <div>
              <p className="eyebrow">
                SECURE EVIDENCE MANAGEMENT
              </p>

              <h1>
                {active === "Overview"
                  ? "Welcome back, System Admin!"
                  : active}
              </h1>

              <p className="subheading">
                Monitor, manage and verify your digital evidence in one place.
              </p>
            </div>

            <button
              className="primary-button"
              onClick={() => {
                setActive("Upload Evidence");
                setMessage("");
                setError("");
              }}
            >
              <CloudUpload size={19} />
              Upload Evidence
            </button>
          </div>

          {/* SUCCESS MESSAGE */}
          {message && (
            <div className="alert success-alert">
              <CheckCircle2 size={18} />
              {message}
            </div>
          )}

          {/* ERROR MESSAGE */}
          {error && (
            <div className="alert error-alert">
              <AlertTriangle size={18} />
              {error}
            </div>
          )}

          {/* PROCESSING ANIMATION */}
          {processingMessage && (
            <div className="processing-banner">
              <div className="processing-spinner">
                <LoaderCircle size={27} />
              </div>

              <div className="processing-details">
                <strong>Security operation in progress</strong>

                <p>{processingMessage}</p>

                <div className="processing-track">
                  <span />
                </div>

                <small>
                  Please wait while TraceVault processes your request.
                </small>
              </div>
            </div>
          )}

          {/* OVERVIEW */}
          {active === "Overview" && (
            <>

              <div className="stats-grid">

                <div className="stat-card">
                  <div className="stat-icon cyan">
                    <Folder size={24} />
                  </div>

                  <div>
                    <span>Total Evidence</span>
                    <h2>{records.length}</h2>
                    <p>Actual uploaded records</p>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon green">
                    <ShieldCheck size={24} />
                  </div>

                  <div>
                    <span>Verified Files</span>
                    <h2>{verifiedCount}</h2>
                    <p>Successful integrity checks</p>
                  </div>
                </div>

                <div className="stat-card">
                  <div className="stat-icon orange">
                    <Clock3 size={24} />
                  </div>

                  <div>
                    <span>Not Yet Verified</span>
                    <h2>{records.length - verifiedCount}</h2>
                    <p>Awaiting verification</p>
                  </div>
                </div>

              </div>

              <div className="content-grid">

                {/* RECENT EVIDENCE */}
                <section className="panel evidence-panel">

                  <div className="panel-heading">
                    <div>
                      <h3>Recent Evidence</h3>
                      <p>Latest uploaded files and their integrity status</p>
                    </div>

                    <button
                      className="outline-button"
                      onClick={() => setActive("Evidence Vault")}
                    >
                      View All
                    </button>
                  </div>

                  {records.length === 0 ? (
                    <div className="empty-state">
                      <Folder size={35} />
                      <p>No evidence uploaded yet.</p>
                    </div>
                  ) : (

                    <div className="table-wrap">
                      <table>
                        <thead>
                          <tr>
                            <th>FILE NAME</th>
                            <th>SIZE</th>
                            <th>DATE ADDED</th>
                            <th>STATUS</th>
                            <th>ACTION</th>
                          </tr>
                        </thead>

                        <tbody>
                          {records.slice(0, 5).map(record => {
                            const result =
                              verification[record.id]?.result;

                            return (
                              <tr key={record.id}>
                                <td>
                                  <div className="file-cell">
                                    <FileText size={21} />
                                    {record.originalName}
                                  </div>
                                </td>

                                <td>{formatSize(record.size)}</td>

                                <td>{dateFormat(record.uploadedAt)}</td>

                                <td>
                                  {result ? (
                                    <span
                                      className={`status ${
                                        result.isValid
                                          ? "verified"
                                          : "failed"
                                      }`}
                                    >
                                      {result.isValid
                                        ? "Verified"
                                        : "Failed"}
                                    </span>
                                  ) : (
                                    <span className="status pending">
                                      Not checked
                                    </span>
                                  )}
                                </td>

                                <td>
                                  <button
                                    className="verify-button"
                                    onClick={() => verifyEvidence(record.id)}
                                    disabled={
                                      verification[record.id]?.loading
                                    }
                                  >
                                    {verification[record.id]?.loading
                                      ? "Checking..."
                                      : "Verify"}
                                  </button>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}

                  <div className="table-footer">
                    Showing {Math.min(records.length, 5)} of {records.length} evidence
                  </div>

                </section>

                {/* INTEGRITY MONITOR */}
                <section className="panel integrity-panel">

                  <div className="panel-heading">
                    <div>
                      <h3>Integrity Monitor</h3>
                      <p>SHA-256 verification overview</p>
                    </div>

                    <ShieldCheck size={24} className="teal-icon" />
                  </div>

                  <div className="integrity-circle">
                    <div>
                      <strong>SHA</strong>
                      <span>256</span>
                    </div>
                  </div>

                  <div className="integrity-message">
                    <ShieldCheck size={24} />

                    <div>
                      <strong>Verification available</strong>
                      <p>
                        Run an integrity check on your evidence files.
                      </p>
                    </div>
                  </div>

                </section>
              </div>

              <div className="bottom-note">
                <div className="note-icon">
                  <LockKeyhole size={25} />
                </div>

                <div>
                  <h3>SHA-256 Integrity Verification</h3>
                  <p>
                    TraceVault compares the stored file hash with its
                    original recorded hash to detect changes.
                  </p>
                </div>
              </div>

            </>
          )}

          {/* UPLOAD EVIDENCE */}
          {active === "Upload Evidence" && (

            <section className="panel upload-panel">

              <div className="panel-heading">
                <div>
                  <h3>Register New Evidence</h3>
                  <p>
                    Upload a file and generate its SHA-256 fingerprint.
                  </p>
                </div>

                <CloudUpload size={27} className="teal-icon" />
              </div>

              <form
                onSubmit={uploadEvidence}
                className="upload-form"
              >

                <label htmlFor="evidenceFile">
                  Select evidence file
                </label>

                <div className="drop-area">
                  <CloudUpload size={42} />

                  <h3>Choose your evidence file</h3>

                  <p>
                    PDF, images, videos, documents or text files
                  </p>

                  <input
                    id="evidenceFile"
                    type="file"
                    onChange={e =>
                      setSelectedFile(e.target.files[0] || null)
                    }
                  />
                </div>

                {selectedFile && (
                  <div className="selected-file">
                    <FileText size={20} />
                    <span>{selectedFile.name}</span>
                    <span>{formatSize(selectedFile.size)}</span>
                  </div>
                )}

                <p className="upload-hint">
                  Maximum file size: 25 MB.
                </p>

                <button
                  className="primary-button"
                  type="submit"
                  disabled={loading}
                >
                  {loading
                    ? <LoaderCircle className="button-spinner" size={18} />
                    : <Upload size={18} />}

                  {loading
                    ? "Processing evidence..."
                    : "Upload and Generate Hash"}
                </button>

              </form>
            </section>

          )}

          {/* EVIDENCE VAULT */}
          {active === "Evidence Vault" && (

            <section className="panel evidence-panel">

              <div className="panel-heading">
                <div>
                  <h3>Evidence Vault</h3>
                  <p>
                    Manage and verify your registered digital evidence.
                  </p>
                </div>

                <button
                  className="outline-button"
                  onClick={fetchEvidence}
                >
                  <RefreshCw size={15} /> Refresh
                </button>
              </div>

              {filteredRecords.length === 0 ? (
                <div className="empty-state">
                  <Folder size={35} />
                  <p>No matching evidence records found.</p>
                </div>
              ) : (

                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>FILE NAME</th>
                        <th>SIZE</th>
                        <th>DATE ADDED</th>
                        <th>STATUS</th>
                        <th>ACTION</th>
                      </tr>
                    </thead>

                    <tbody>
                      {filteredRecords.map(record => {
                        const result =
                          verification[record.id]?.result;

                        return (
                          <tr key={record.id}>
                            <td>
                              <div className="file-cell">
                                <FileText size={20} />
                                {record.originalName}
                              </div>
                            </td>

                            <td>{formatSize(record.size)}</td>

                            <td>{dateFormat(record.uploadedAt)}</td>

                            <td>
                              <span
                                className={`status ${
                                  result
                                    ? result.isValid
                                      ? "verified"
                                      : "failed"
                                    : "pending"
                                }`}
                              >
                                {result
                                  ? result.isValid
                                    ? "Verified"
                                    : "Failed"
                                  : "Not checked"}
                              </span>
                            </td>

                            <td>
                              <button
                                className="verify-button"
                                onClick={() => verifyEvidence(record.id)}
                                disabled={
                                  verification[record.id]?.loading
                                }
                              >
                                {verification[record.id]?.loading
                                  ? "Checking..."
                                  : "Verify"}
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              {records.map(record => {
                const result = verification[record.id];

                if (!result || result.loading) return null;

                return (
                  <div className="hash-result" key={record.id}>
                    <h3>
                      {record.originalName} — Integrity Result
                    </h3>

                    {result.error ? (
                      <p className="error-text">{result.error}</p>
                    ) : (
                      <>
                        <p
                          className={
                            result.result.isValid
                              ? "success-text"
                              : "error-text"
                          }
                        >
                          {result.result.message ||
                            (result.result.isValid
                              ? "Integrity check passed"
                              : "Integrity check failed")}
                        </p>

                        <label>Original SHA-256</label>
                        <code>{result.result.originalHash}</code>

                        <label>Current SHA-256</label>
                        <code>{result.result.currentHash}</code>
                      </>
                    )}
                  </div>
                );
              })}

            </section>

          )}

          {/* AUDIT HISTORY */}
          {active === "Audit History" && (

            <section className="panel">

              <div className="panel-heading">
                <div>
                  <h3>Evidence Activity</h3>
                  <p>
                    Recorded uploads and verification activity in this session.
                  </p>
                </div>

                <History size={24} className="teal-icon" />
              </div>

              {records.length === 0 ? (
                <div className="empty-state">
                  No activity available yet.
                </div>
              ) : (

                records.map(record => (
                  <div className="audit-item" key={record.id}>
                    <CheckCircle2 size={21} />

                    <div>
                      <strong>{record.originalName}</strong>
                      <p>
                        File uploaded and SHA-256 hash generated
                      </p>
                      <small>{dateFormat(record.uploadedAt)}</small>
                    </div>
                  </div>
                ))

              )}

            </section>

          )}

          {/* SETTINGS */}
          {active === "Settings" && (

            <section className="panel settings-panel">

              <div className="panel-heading">
                <div>
                  <h3>Platform Settings</h3>
                  <p>
                    TraceVault configuration and system information.
                  </p>
                </div>

                <Settings size={24} className="teal-icon" />
              </div>

              <div className="setting-row">
                <LockKeyhole size={21} />
                <div>
                  <strong>Hash Algorithm</strong>
                  <p>SHA-256</p>
                </div>
              </div>

              <div className="setting-row">
                <CloudUpload size={21} />
                <div>
                  <strong>Maximum Upload Size</strong>
                  <p>25 MB</p>
                </div>
              </div>

              <div className="setting-row">
                <ShieldCheck size={21} />
                <div>
                  <strong>Backend API</strong>
                  <p>https://tracevault-vquy.onrender.com</p>
                </div>
              </div>

            </section>

          )}

        </section>
      </main>

    </div>
  );
}

export default App;