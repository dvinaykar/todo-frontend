import { fetchWithAuth } from '../utils/apiInterceptor';

const API_BASE_URL = 'http://localhost:7002/todo';

export interface Task {
  id: number;
  title: string;
  description: string;
  done: boolean;
  priority: number;
  createdAt: string | null;
  dueDate: string | null;
}

interface TaskPage {
  content: Task[];
  totalPages: number;
  totalElements: number;
  size: number;
  number: number;
}
interface Labels{
  label:string;
}
interface Comments{
  id:number;
  comment:string;
  madeAt:string;

}
interface Reminders{

  remindat:string;
 
}
export interface FullTask{
  task:Task;
  labelList:Labels[];
  reminder:Reminders;
  commentList:Comments[];
}
export const taskService = {
  getTasks: async (priority ='', page = 0, size = 3, sortBy = 'priority'): Promise<TaskPage> => {
    let url = `${API_BASE_URL}/tasks?page=${page}&size=${size}&sortBy=${sortBy}`;
    if(priority!== '')
        url +=`&priority=${Number(priority)}`;
    const response = await fetchWithAuth(url, { method: 'GET' });

    if (!response.ok) throw new Error(`Failed to fetch tasks: ${response.statusText}`);
    return response.json();
  },
  addTask:async(fullTask :FullTask):Promise<FullTask>=>{
    const url=`${API_BASE_URL}/tasks/add`;
    console.log( JSON.stringify(fullTask));
    const response = await fetchWithAuth(url,
      {method:'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      body: JSON.stringify(fullTask),
  });
  if (response.status!==201) throw new Error(`Failed to add tasks: ${response.statusText}`);
  return response.json();
  },
  getFullTask:async(taskId:number):Promise<FullTask>=>{
    const url=`${API_BASE_URL}/tasks/${taskId}`;
    const response=await fetchWithAuth(url,
      {
        method:'GET',
      }
    );
    if (!response.ok) throw new Error(`Failed to fetch tasks: ${response.statusText}`);
    return response.json();

  }
};
