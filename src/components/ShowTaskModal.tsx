import  { useEffect, useState } from "react";
import { taskService, FullTask } from "../services/taskService";
import "../styles/showtask.css";

interface ShowTaskModalProps {
  onClose: () => void;
  taskId: number;
}

export default function ShowTaskModal({ onClose, taskId }: ShowTaskModalProps) {
  const [task, setTask] = useState<FullTask | null>(null);

  useEffect(() => {
    const fetchTask = async () => {
      try {
        const data = await taskService.getFullTask(taskId);
        setTask(data);
      } catch (err) {
        console.error("Error fetching task:", err);
        alert("Failed to load task");
      }
    };

    fetchTask();
  }, [taskId]);

  if (!task) return null;

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        <div className="modal-content">
          {/* Left Section */}
          <div className="modal-left">
            <h2 className="modal-title">{task.task.title}</h2>
            <p className="modal-subtext">{task.task.description}</p>
            <div className="modal-assignee">R</div>
             <h2 className="modal-title">Comments</h2>
             <ul>
                {task.commentList.map(comment => (
                    <li key={comment.id} >
                        <p className="modal-subtext">{comment.comment}</p>
                    </li>
                ))}
             </ul>

          </div>

          {/* Right Section */}
          <div className="modal-right">
            
            <div className="detail-row">
              <span className="detail-label">Date:</span>
              <span className="detail-value">{task.task.createdAt ?? "—"}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Deadline:</span>
              <span className="detail-value">{task.task.dueDate ?? "—"}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Priority:</span>
              <span className="detail-value">{task.task.priority}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Labels:</span>
              <span className="detail-value">
                {task.labelList.length > 0
                  ? task.labelList.map(l => l.label).join(", ")
                  : "—"}
              </span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Reminders:</span>
              <span className="detail-value">{task.reminder?.remindat ? new Date(task.reminder.remindat).toLocaleString("en-GB", {
                                                                        day: "2-digit",
                                                                        month: "2-digit",
                                                                        year: "numeric",
                                                                        hour: "2-digit",
                                                                        minute: "2-digit",
                                                                        hour12: false,
                                                                        }).replace(",", ":")
                                                                    : "—"}
                                                                    
              </span>
            </div>
           
          </div>
        </div>

        <div className="modal-actions">
          <button onClick={onClose} className="modal-button cancel">
            Close
          </button>
        </div>
      </div>
    </div>
  );
}