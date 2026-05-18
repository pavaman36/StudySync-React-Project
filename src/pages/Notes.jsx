import React, { useContext, useState, useRef } from 'react';
import { AppContext } from '../context/AppContext';
import { useToast } from '../hooks/useToast';
import { 
  IoSearchOutline, 
  IoAddOutline, 
  IoTrashOutline,
  IoDocumentTextOutline,
  IoEyeOutline,
  IoCreateOutline
} from 'react-icons/io5';
import Button from '../components/Button';
import Card from '../components/Card';
import './Notes.css';

export default function Notes() {
  const { notes, addNote, updateNote, deleteNote } = useContext(AppContext);
  const toast = useToast();

  // Active Selected Note State
  const [activeNoteId, setActiveNoteId] = useState(notes[0]?.id || null);
  const [searchTerm, setSearchTerm] = useState('');
  const [viewMode, setViewMode] = useState('edit'); // edit, preview

  // useRef focus hook: Focus the title input field when adding a new note!
  const noteTitleInputRef = useRef(null);

  const activeNote = notes.find(n => n.id === activeNoteId);

  const handleCreateNewNote = () => {
    const newNote = addNote('New Study Note', 'Write your markdown notes here...', 'General');
    setActiveNoteId(newNote.id);
    toast.success('Generated new note!');
    
    // Autofocus hook (useRef)
    setTimeout(() => {
      if (noteTitleInputRef.current) noteTitleInputRef.current.focus();
    }, 100);
  };

  const handleUpdate = (field, val) => {
    if (!activeNoteId) return;
    updateNote(activeNoteId, { [field]: val });
  };

  const handleDelete = (id) => {
    deleteNote(id);
    toast.warning('Note deleted.');
    
    // Select another note if possible
    const remaining = notes.filter(n => n.id !== id);
    if (remaining.length > 0) {
      setActiveNoteId(remaining[0].id);
    } else {
      setActiveNoteId(null);
    }
  };

  // Filter Notes List based on Search
  const filteredNotes = notes.filter(n => 
    n.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    n.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
    n.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const formatSnippet = (content, limit = 60) => {
    const cleanStr = content.replace(/[#*`\[\]]/g, '');
    if (cleanStr.length <= limit) return cleanStr;
    return cleanStr.substring(0, limit) + '...';
  };

  return (
    <div className="notes-layout animate-fade-in">
      {/* Left sidebar list drawer */}
      <div className="notes-sidebar-panel glass-panel">
        <div className="notes-sb-header">
          <div className="search-box">
            <IoSearchOutline className="search-icon" />
            <input 
              type="text" 
              placeholder="Search notes..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <Button variant="primary" onClick={handleCreateNewNote} className="add-note-btn">
            <IoAddOutline size={18} /> New Note
          </Button>
        </div>

        <div className="notes-list">
          {filteredNotes.length === 0 ? (
            <div className="empty-notes-sidebar">
              <p>No notes found.</p>
            </div>
          ) : (
            filteredNotes.map((note) => (
              <div 
                key={note.id} 
                className={`note-list-item ${note.id === activeNoteId ? 'active' : ''}`}
                onClick={() => setActiveNoteId(note.id)}
              >
                <div className="note-li-icon"><IoDocumentTextOutline size={18} /></div>
                <div className="note-li-details">
                  <span className="note-li-title">{note.title}</span>
                  <span className="note-li-snippet">{formatSnippet(note.content)}</span>
                  <div className="note-li-footer">
                    <span className="badge badge-primary">{note.category}</span>
                    <span className="note-li-date">{new Date(note.updatedAt).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Right details / Work space panel */}
      <div className="notes-editor-workspace glass-panel">
        {activeNote ? (
          <div className="note-workspace-container">
            {/* Header toolbar */}
            <div className="note-editor-header">
              <div className="note-eh-inputs">
                <input 
                  ref={noteTitleInputRef} /* Focus hook mapping */
                  className="note-title-input" 
                  type="text" 
                  value={activeNote.title} 
                  onChange={(e) => handleUpdate('title', e.target.value)}
                  placeholder="Note Title"
                />
                
                <input 
                  className="note-category-input"
                  type="text" 
                  value={activeNote.category} 
                  onChange={(e) => handleUpdate('category', e.target.value)}
                  placeholder="Category (e.g. History)"
                />
              </div>

              <div className="note-eh-actions">
                <div className="toggle-view-buttons">
                  <button 
                    className={`toggle-btn ${viewMode === 'edit' ? 'active' : ''}`}
                    onClick={() => setViewMode('edit')}
                  >
                    <IoCreateOutline size={16} /> Edit
                  </button>
                  <button 
                    className={`toggle-btn ${viewMode === 'preview' ? 'active' : ''}`}
                    onClick={() => setViewMode('preview')}
                  >
                    <IoEyeOutline size={16} /> Preview
                  </button>
                </div>

                <button 
                  className="note-del-workspace-btn"
                  onClick={() => handleDelete(activeNote.id)}
                  title="Delete Note"
                >
                  <IoTrashOutline size={18} />
                </button>
              </div>
            </div>

            {/* Editing Box */}
            <div className="note-body-workspace">
              {viewMode === 'edit' ? (
                <textarea 
                  className="note-textarea form-control"
                  placeholder="Write your markdown and thoughts..."
                  value={activeNote.content}
                  onChange={(e) => handleUpdate('content', e.target.value)}
                />
              ) : (
                <div className="note-markdown-preview">
                  {/* Rich markdown simulator helper */}
                  <h4 className="preview-indicator">Markdown Styled Output Preview</h4>
                  <div className="markdown-render-box">
                    <div className="rendered-content">
                      {activeNote.content.split('\n').map((line, idx) => {
                        if (line.startsWith('# ')) {
                          return <h1 key={idx}>{line.substring(2)}</h1>;
                        } else if (line.startsWith('## ')) {
                          return <h2 key={idx}>{line.substring(3)}</h2>;
                        } else if (line.startsWith('### ')) {
                          return <h3 key={idx}>{line.substring(4)}</h3>;
                        } else if (line.startsWith('- ') || line.startsWith('* ')) {
                          return <li key={idx}>{line.substring(2)}</li>;
                        } else if (line.trim() === '') {
                          return <br key={idx} />;
                        } else {
                          return <p key={idx}>{line}</p>;
                        }
                      })}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        ) : (
          <div className="empty-workspace">
            <IoDocumentTextOutline size={48} className="empty-icon animate-float" />
            <h3>No Active Note Selected</h3>
            <p>Select a note from the sidebar panel, or create a new document to begin writing.</p>
            <Button variant="primary" onClick={handleCreateNewNote}>
              Create New Note
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
