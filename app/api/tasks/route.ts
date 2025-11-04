import { NextResponse } from "next/server";
import {taskData} from "@/app/data/tasks";
import fs from "fs/promises";
import path from "path";
import type { Task } from "@/app/types/tasks";

export async function GET() {
  return NextResponse.json({tasks:taskData}, { status: 200 });
}

export async function POST(request: Request) {
  try{
    const newTaskId = taskData.length > 0 ? Math.max(...taskData.map(t => Number(t.id))) + 1 : 1;
    const newTaskInput = await request.json();
    const newTask: Task = {
      id: Number(newTaskId),
      ...newTaskInput
    };
    taskData.push(newTask);
    await fs.writeFile(path.join(process.cwd(), 'app/data/tasks.json'), JSON.stringify(taskData, null, 2));
    return NextResponse.json({ message: "Task created", task:newTask }, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create task" }, { status: 500 });
  } 
}
