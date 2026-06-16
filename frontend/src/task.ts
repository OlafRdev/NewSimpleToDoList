export interface Task {
    id: number;
    name: string;
    description: string;
    color: string;
    due_date: string | null;
    completed: boolean;
    created_at: string;
    updated_at: string;
}