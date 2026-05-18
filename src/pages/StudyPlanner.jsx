import React, { useContext, useState, useRef } from 'react';
import { AppContext } from '../context/AppContext';
import { useToast } from '../hooks/useToast';
import { 
  IoAddOutline, 
  IoSearchOutline, 
  IoFilterOutline, 
  IoCalendarOutline, 
  IoBookmarkOutline,
  IoCheckmarkCircleSharp,
  IoEllipseOutline,
  IoTrashOutline,
  IoCreateOutline
} from 'react-icons/io5';
import Button from '../components/Button';
import Card from '../components/Card';
import Modal from '../components/Modal';
import './StudyPlanner.css';

export default function StudyPlanner() {
  const { tasks, addTask, updateTask, deleteTask, toggleTaskCompletion } = useContext(AppContext);
  const toast = useToast();

  // Search & Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // all, active, completed, overdue
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [subjectFilter, setSubjectFilter] = useState('all');

  // Modal States
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Form States (Controlled Components)
  const [taskTitle, setTaskTitle] = useState('');
  const [taskSubject, setTaskSubject] = useState('General');
  const [taskDueDate, setTaskDueDate] = useState('');
  const [taskPriority, setTaskPriority] = useState('medium');
  const [taskDesc, setTaskDesc] = useState('');

  // useRef focus management: Auto-focus the input field inside task form when opened!
  const taskTitleInputRef = useRef(null);

  // List of subject categories
  const SUBJECTS = ['General', 'Mathematics', 'Computer Science', 'Chemistry', 'Physics', 'Biology', 'Economics', 'Literature'];

  // Handle Add Task Submission
  const handleAddTaskSubmit = (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) {
      toast.error('Task title is required!');
      return;
    }
    if (!taskDueDate) {
      toast.error('Due date is required!');
      return;
    }

    addTask({
      title: taskTitle,
      subject: taskSubject,
      dueDate: taskDueDate,
      priority: taskPriority,
      description: taskDesc
    });

    toast.success('Study task scheduled successfully!');
    resetForm();
    setIsAddModalOpen(false);
  };

  // Open Edit Modal
  const openEditModal = (task) => {
    setEditingTask(task);
    setTaskTitle(task.title);
    setTaskSubject(task.subject);
    setTaskDueDate(task.dueDate);
    setTaskPriority(task.priority);
    setTaskDesc(task.description || '');
    setIsEditModalOpen(true);
  };

  // Handle Edit Task Submission
  const handleEditTaskSubmit = (e) => {
    e.preventDefault();
    if (!taskTitle.trim()) {
      toast.error('Task title is required!');
      return;
    }

    updateTask(editingTask.id, {
      title: taskTitle,
      subject: taskSubject,
      dueDate: taskDueDate,
      priority: taskPriority,
      description: taskDesc
    });

    toast.success('Study task updated!');
    resetForm();
    setIsEditModalOpen(false);
  };

  const handleDelete = (id) => {
    deleteTask(id);
    toast.warning('Task deleted.');
  };

  const resetForm = () => {
    setTaskTitle('');
    setTaskSubject('General');
    setTaskDueDate('');
    setTaskPriority('medium');
    setTaskDesc('');
    setEditingTask(null);
  };

  // Check if a task is overdue
  const isOverdue = (task) => {
    if (task.isCompleted) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(task.dueDate);
    return due < today;
  };

  // Filter Tasks list
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          task.subject.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesStatus = true;
    if (statusFilter === 'active') matchesStatus = !task.isCompleted;
    else if (statusFilter === 'completed') matchesStatus = task.isCompleted;
    else if (statusFilter === 'overdue') matchesStatus = isOverdue(task);

    const matchesPriority = priorityFilter === 'all' || task.priority === priorityFilter;
    const matchesSubject = subjectFilter === 'all' || task.subject === subjectFilter;

    return matchesSearch && matchesStatus && matchesPriority && matchesSubject;
  });

  return (
    <div className="planner-layout animate-fade-in">
      {/* Header controls toolbar */}
      <div className="planner-toolbar glass-panel">
        <div className="search-box">
          <IoSearchOutline className="search-icon" />
          <input 
            type="text" 
            placeholder="Search study tasks or subjects..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="filter-group">
          {/* Status filter */}
          <div className="select-wrapper">
            <IoFilterOutline className="select-icon" />
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="all">All Status</option>
              <option value="active">Active Tasks</option>
              <option value="completed">Completed</option>
              <option value="overdue">Overdue ⚠️</option>
            </select>
          </div>

          {/* Priority filter */}
          <div className="select-wrapper">
            <IoBookmarkOutline className="select-icon" />
            <select value={priorityFilter} onChange={(e) => setPriorityFilter(e.target.value)}>
              <option value="all">All Priority</option>
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </div>

          {/* Subject filter */}
          <div className="select-wrapper">
            <IoCalendarOutline className="select-icon" />
            <select value={subjectFilter} onChange={(e) => setSubjectFilter(e.target.value)}>
              <option value="all">All Subjects</option>
              {SUBJECTS.map((sub, idx) => (
                <option key={idx} value={sub}>{sub}</option>
              ))}
            </select>
          </div>
        </div>

        <Button 
          variant="primary" 
          onClick={() => {
            resetForm();
            setIsAddModalOpen(true);
            // Focus hook using setTimeout to let modal render first
            setTimeout(() => {
              if (taskTitleInputRef.current) taskTitleInputRef.current.focus();
            }, 100);
          }}
        >
          <IoAddOutline size={18} /> Schedule Task
        </Button>
      </div>

      {/* 
        CRITICAL CONCEPT DEMONSTRATED: Props Drilling
        We drill the filteredTasks list and operational callbacks down to TaskList component
      */}
      <TaskList 
        taskList={filteredTasks} 
        onToggle={toggleTaskCompletion}
        onEdit={openEditModal}
        onDelete={handleDelete}
        isOverdueCheck={isOverdue}
      />

      {/* ADD TASK MODAL */}
      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="Schedule New Study Task">
        <form onSubmit={handleAddTaskSubmit} className="task-form">
          <div className="form-group">
            <label className="form-label" htmlFor="add-task-title">Task Title</label>
            <input 
              id="add-task-title"
              ref={taskTitleInputRef} /* Focus hook integration */
              className="form-control"
              type="text" 
              placeholder="e.g. Read Physics Chapter 3"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="add-task-subject">Subject</label>
              <select 
                id="add-task-subject"
                className="form-control" 
                value={taskSubject} 
                onChange={(e) => setTaskSubject(e.target.value)}
              >
                {SUBJECTS.map((sub, idx) => (
                  <option key={idx} value={sub}>{sub}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="add-task-priority">Priority</label>
              <select 
                id="add-task-priority"
                className="form-control" 
                value={taskPriority} 
                onChange={(e) => setTaskPriority(e.target.value)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="add-task-due">Due Date</label>
            <input 
              id="add-task-due"
              className="form-control" 
              type="date" 
              value={taskDueDate} 
              onChange={(e) => setTaskDueDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="add-task-desc">Description (Optional)</label>
            <textarea 
              id="add-task-desc"
              className="form-control text-area-control" 
              placeholder="Add key objectives or chapters to focus on..." 
              value={taskDesc}
              onChange={(e) => setTaskDesc(e.target.value)}
              rows="3"
            />
          </div>

          <div className="modal-actions">
            <Button variant="outline" onClick={() => setIsAddModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Create Schedule</Button>
          </div>
        </form>
      </Modal>

      {/* EDIT TASK MODAL */}
      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="Modify Study Task">
        <form onSubmit={handleEditTaskSubmit} className="task-form">
          <div className="form-group">
            <label className="form-label" htmlFor="edit-task-title">Task Title</label>
            <input 
              id="edit-task-title"
              className="form-control"
              type="text" 
              placeholder="e.g. Read Physics Chapter 3"
              value={taskTitle}
              onChange={(e) => setTaskTitle(e.target.value)}
            />
          </div>

          <div className="form-row">
            <div className="form-group">
              <label className="form-label" htmlFor="edit-task-subject">Subject</label>
              <select 
                id="edit-task-subject"
                className="form-control" 
                value={taskSubject} 
                onChange={(e) => setTaskSubject(e.target.value)}
              >
                {SUBJECTS.map((sub, idx) => (
                  <option key={idx} value={sub}>{sub}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label className="form-label" htmlFor="edit-task-priority">Priority</label>
              <select 
                id="edit-task-priority"
                className="form-control" 
                value={taskPriority} 
                onChange={(e) => setTaskPriority(e.target.value)}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="edit-task-due">Due Date</label>
            <input 
              id="edit-task-due"
              className="form-control" 
              type="date" 
              value={taskDueDate} 
              onChange={(e) => setTaskDueDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label" htmlFor="edit-task-desc">Description (Optional)</label>
            <textarea 
              id="edit-task-desc"
              className="form-control text-area-control" 
              placeholder="Add key objectives or chapters to focus on..." 
              value={taskDesc}
              onChange={(e) => setTaskDesc(e.target.value)}
              rows="3"
            />
          </div>

          <div className="modal-actions">
            <Button variant="outline" onClick={() => setIsEditModalOpen(false)}>Cancel</Button>
            <Button type="submit" variant="primary">Save Changes</Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

/**
 * TaskList Sub-Component (Receives drilled props)
 */
function TaskList({ taskList, onToggle, onEdit, onDelete, isOverdueCheck }) {
  if (taskList.length === 0) {
    return (
      <div className="empty-planner glass-panel">
        <h3>No Study Tasks Found</h3>
        <p>Try clearing filters or search to view schedules, or add a brand new task above!</p>
      </div>
    );
  }

  return (
    <div className="tasks-grid">
      {taskList.map((task) => (
        <TaskCard 
          key={task.id} 
          task={task} 
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
          isOverdue={isOverdueCheck(task)}
        />
      ))}
    </div>
  );
}

/**
 * TaskCard Item Component (Second layer of props drilling)
 */
function TaskCard({ task, onToggle, onEdit, onDelete, isOverdue }) {
  return (
    <Card 
      hoverable={true} 
      className={`task-card-item ${task.isCompleted ? 'completed-card' : ''} ${isOverdue ? 'overdue-card' : ''}`}
    >
      <div className="task-card-main">
        {/* Toggle completion */}
        <button className="task-card-check" onClick={() => onToggle(task.id)}>
          {task.isCompleted ? (
            <IoCheckmarkCircleSharp className="check-icon completed" size={22} />
          ) : (
            <IoEllipseOutline className="check-icon" size={22} />
          )}
        </button>

        <div className="task-card-details">
          <h4 className="task-title-text">{task.title}</h4>
          {task.description && <p className="task-desc-text">{task.description}</p>}
          
          <div className="task-metadata-tags">
            <span className="badge badge-primary">{task.subject}</span>
            <span className="task-due-date-lbl">
              🕒 Due: {task.dueDate} {isOverdue && <span className="overdue-tag">OVERDUE</span>}
            </span>
          </div>
        </div>
      </div>

      <div className="task-card-footer">
        <span className={`badge badge-${task.priority === 'high' ? 'danger' : task.priority === 'medium' ? 'warning' : 'primary'}`}>
          {task.priority} Priority
        </span>

        <div className="task-card-actions">
          <button className="card-act-btn edit-btn" onClick={() => onEdit(task)} title="Edit Task">
            <IoCreateOutline size={18} />
          </button>
          <button className="card-act-btn delete-btn" onClick={() => onDelete(task.id)} title="Delete Task">
            <IoTrashOutline size={18} />
          </button>
        </div>
      </div>
    </Card>
  );
}
