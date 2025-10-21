import React, { useState } from "react";
import { taskService } from "../services/taskService";
import "../styles/styles.css"

interface TaskModalProps {
  onClose: () => void;
  onTaskAdded: () => void;
}

export default function TaskModal({ onClose, onTaskAdded }: TaskModalProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<number | "">("");
  const [dueDate, setDueDate] = useState("");
  const [labels, setLabels] = useState<string>("");
  const [comments, setComments] = useState<string>("");
  const [remindAt, setRemindAt] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const fullTask = {
      task: {
        title,
        description,
        done: false,
        priority: priority === "" ? 0 : Number(priority),
        createdAt: null,
        dueDate,
      },
      labelList: labels
        .split(",")
        .map(label => ({ label: label.trim() }))
        .filter(l => l.label.length > 0),
      reminder: remindAt
        ? {  remindAt, }
        : {  remindAt: "",},
      commentList: comments
        .split(",")
        .map(comment => ({
          comment: comment.trim(),
          madeAt: "",
        }))
        .filter(c => c.comment.length > 0),
    };

    try {
      await taskService.addTask(fullTask);
      onTaskAdded();
      onClose();
    } catch (err) {
      console.error("Error adding task:", err);
      alert("Failed to add task");
    }
  };

return (
  <div className="modal-overlay">
    <div className="modal-container">
      <h2 className="modal-title">Add New Task</h2>

      <form onSubmit={handleSubmit} className="modal-form">
        <h1>Title</h1>
        <input
          type="text"
          value={title}
          onChange={e => setTitle(e.target.value)}
          className="modal-input"
          required
        />
        
        <h1>Description</h1>
        <textarea
          value={description}
          onChange={e => setDescription(e.target.value)}
          className="modal-textarea"
        ></textarea>

        <div className="modal-row">
          <div className="modal-field">
          <h1>Priority</h1>
          <input
            type="number"
            value={priority}
            onChange={e => setPriority(e.target.value === "" ? "" : Number(e.target.value))}
            className="modal-input2"
          />
          </div>

          <div className="modal-field">
          <h1>Duedate</h1>
          <input
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
            className="modal-input2"
          />
          </div>
          
        </div>
        <h1>Labels</h1>
        <input
          type="text"
          placeholder="comma separated"
          value={labels}
          onChange={e => setLabels(e.target.value)}
          className="modal-input"
        />

        <h1>Reminder</h1>
        <input
          type="datetime-local"
          value={remindAt}
          onChange={e => setRemindAt(e.target.value)}
          className="modal-input"
        />

        <h1>Comments</h1>
        <input
          type="text"
          placeholder="comma separated"
          value={comments}
          onChange={e => setComments(e.target.value)}
          className="modal-input"
        />

        <div className="modal-actions">
          <button
            type="button"
            onClick={onClose}
            className="modal-button cancel"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="modal-button submit"
          >
            Add Task
          </button>
        </div>
      </form>
    </div>
  </div>
);
}