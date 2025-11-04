import { NextResponse } from "next/server";
import {taskData} from "@/app/data/tasks";
import fs from "fs/promises";
import path from "path";
import type { Task } from "@/app/types/tasks";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const task = taskData.find(
      (taskRecord) => taskRecord.id === Number(id)
    );
    return NextResponse.json({ task });
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch task" }, { status: 500 });
  }
}

export async function PUT(request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try{
    const { id } = await params;
    const body = await request.json();
    const task = taskData.find(
      (taskRecord) => taskRecord.id === Number(id)
    );
    const updatedTask = { ...task, ...body };
    const taskIndex = taskData.findIndex(
      (taskRecord) => taskRecord.id === Number(id)
    );
    if (taskIndex !== -1) {
      taskData[taskIndex] = updatedTask;
    }
    await fs.writeFile(path.join(process.cwd(), 'app/data/tasks.json'), JSON.stringify(taskData, null, 2));
    if (!task) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }

    return NextResponse.json({ messages: "Task Updated", task: updatedTask }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update task" }, { status: 500 });
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const taskIndex = taskData.findIndex(
      (taskRecord) => taskRecord.id === Number(id)
    );
    if (taskIndex === -1) {
      return NextResponse.json({ error: "Task not found" }, { status: 404 });
    }
    taskData.splice(taskIndex, 1);
    await fs.writeFile(path.join(process.cwd(), 'app/data/tasks.json'), JSON.stringify(taskData, null, 2));
    return NextResponse.json({ message: "Task Deleted" }, { status: 200 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete task" }, { status: 500 });
  }
}