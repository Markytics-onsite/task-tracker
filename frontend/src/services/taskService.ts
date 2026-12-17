
import type { Task, CreateTaskData, TaskStatus } from '../types/task'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL
const API_URL = `${API_BASE_URL}/tasks/`
// Extract meaningful error messages from the backend
async function getErrorMessage(
  response: Response,
  fallback: string
): Promise<string> {
  try {
    const errorData: Record<string, unknown> = await response.json()

    if (typeof errorData.detail === 'string') {
      return errorData.detail
    }

    for (const value of Object.values(errorData)) {
      if (typeof value === 'string') {
        return value
      }

      if (Array.isArray(value) && typeof value[0] === 'string') {
        return value[0]
      }
    }

    return fallback
  } catch {
    return fallback
  }
}

// Fetch all tasks
export async function getTasks(): Promise<Task[]> {
  const response = await fetch(API_URL)

  if (!response.ok) {
  throw new Error(
    await getErrorMessage(response, 'Failed to fetch tasks')
  )
}

  return response.json()
}

// Create a new task
export async function createTask(data: CreateTaskData): Promise<Task> {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  })

  if (!response.ok) {
  throw new Error(
    await getErrorMessage(response, 'Failed to create task')
  )
}

  return response.json()
}

// Update task status
export async function updateTaskStatus(
  id: number,
  status: TaskStatus
): Promise<Task> {
  const response = await fetch(`${API_URL}${id}/`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ status }),
  })

 if (!response.ok) {
  throw new Error(
    await getErrorMessage(response, 'Failed to update task')
  )
}

  return response.json()
}

// Delete a task
export async function deleteTask(id: number): Promise<void> {
  const response = await fetch(`${API_URL}${id}/`, {
    method: 'DELETE',
  })

 if (!response.ok) {
  throw new Error(
    await getErrorMessage(response, 'Failed to delete task')
  )
}
}
