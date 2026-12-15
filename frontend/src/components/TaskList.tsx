
import { useTasks, useUpdateTaskStatus, useDeleteTask } from '../hooks/useTasks'
import type { TaskStatus } from '../types/task'

function TaskList() {
  const { data: tasks, isLoading, isError, error } = useTasks()

  const updateStatus = useUpdateTaskStatus()
  const deleteTask = useDeleteTask()

  function handleStatusChange(id: number, status: TaskStatus) {
    updateStatus.mutate({ id, status })
  }

  function handleDelete(id: number) {
    if (window.confirm('Are you sure you want to delete this task?')) {
      deleteTask.mutate(id)
    }
  }

  if (isLoading) {
    return (
      <div className="task-message">
        Loading tasks...
      </div>
    )
  }

  if (isError) {
    return (
      <div className="task-message task-error">
        Error loading tasks: {error.message}
      </div>
    )
  }

  if (!tasks || tasks.length === 0) {
    return (
      <div className="task-message empty-state">
        <p className="empty-title">No tasks available</p>
        <p>Create your first task to get started.</p>
      </div>
    )
  }

  return (
    <div className="task-list">
          {updateStatus.isError && (
      <div className="task-message task-error">
        Error updating task: {updateStatus.error.message}
      </div>
    )}

    {deleteTask.isError && (
      <div className="task-message task-error">
        Error deleting task: {deleteTask.error.message}
      </div>
    )}
      {tasks.map((task) => (
        <article className="task-card" key={task.id}>
          <div className="task-card-content">
            <div className="task-details">
              <h3>{task.title}</h3>

              {task.description && (
                <p className="task-description">
                  {task.description}
                </p>
              )}

              <p className="task-due-date">
                Due date: {task.due_date}
              </p>
            </div>

            <div className="task-actions">
              <div className="status-control">
                <label htmlFor={`status-${task.id}`}>Status</label>

                <select
                  id={`status-${task.id}`}
                  className={`status-select status-${task.status.toLowerCase()}`}
                  value={task.status}
                  disabled={updateStatus.isPending}
                  onChange={(event) =>
                    handleStatusChange(
                      task.id,
                      event.target.value as TaskStatus
                    )
                  }
                >
                  <option value="TODO">To Do</option>
                  <option value="IN_PROGRESS">In Progress</option>
                  <option value="DONE">Done</option>
                </select>
              </div>

              <button
                className="delete-button"
                onClick={() => handleDelete(task.id)}
                disabled={deleteTask.isPending}
              >
                Delete
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

export default TaskList
