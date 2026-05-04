import { useContext, useEffect, useState } from "react";
import NoteItem from "./NoteItem";
import Addnote from "./Addnote";
import NoteContext from "../context/notes/NoteContext";
import { useNavigate } from "react-router-dom";

const Note = ({ showAlert }) => {
  const { notes, getnote, editnote } = useContext(NoteContext);
  const navigate = useNavigate();
  const [modalOpen, setModalOpen] = useState(false);
  const [note, setNote] = useState({ id: "", etitle: "", edescription: "", etag: "" });

  useEffect(() => {
    if (localStorage.getItem('token')) getnote();
    else navigate("/login");
    // eslint-disable-next-line
  }, []);

  const updatenote = (current) => {
    setNote({ id: current._id, etitle: current.title, edescription: current.description, etag: current.tag });
    setModalOpen(true);
  };

  const handleUpdate = () => {
    editnote(note.id, note.etitle, note.edescription, note.etag);
    setModalOpen(false);
    showAlert("Note updated successfully", "success");
  };

  const onchange = (e) => setNote({ ...note, [e.target.name]: e.target.value });

  return (
    <>
      <Addnote showAlert={showAlert} />

      <div className="notes-section">
        <h3>Your Notes <span style={{ color: 'var(--text-muted)', fontWeight: 400, fontSize: '0.9rem' }}>({notes.length})</span></h3>
        <div className="notes-grid">
          {notes.length === 0 ? (
            <div className="empty-notes">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
              </svg>
              <p>No notes yet. Add your first note above!</p>
            </div>
          ) : (
            notes.map((n) => (
              <NoteItem key={n._id} note={n} updatenote={updatenote} showAlert={showAlert} />
            ))
          )}
        </div>
      </div>

      {modalOpen && (
        <div className="in-modal-overlay" onClick={() => setModalOpen(false)}>
          <div className="in-modal" onClick={(e) => e.stopPropagation()}>
            <div className="in-modal-header">
              <h3>✏️ Edit Note</h3>
              <button className="in-modal-close" onClick={() => setModalOpen(false)}>×</button>
            </div>
            <div className="in-form-group">
              <label>Title</label>
              <input className="in-form-control" name="etitle" value={note.etitle} onChange={onchange} minLength={5} required />
            </div>
            <div className="in-form-group">
              <label>Description</label>
              <input className="in-form-control" name="edescription" value={note.edescription} onChange={onchange} minLength={5} required />
            </div>
            <div className="in-form-group">
              <label>Tag</label>
              <input className="in-form-control" name="etag" value={note.etag} onChange={onchange} />
            </div>
            <div className="in-modal-footer">
              <button className="btn-outline-in" onClick={() => setModalOpen(false)}>Cancel</button>
              <button
                className="btn-primary-in"
                onClick={handleUpdate}
                disabled={note.etitle.length < 5 || note.edescription.length < 5}
                style={{ opacity: note.etitle.length < 5 || note.edescription.length < 5 ? 0.5 : 1 }}
              >
                Update Note
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Note;
