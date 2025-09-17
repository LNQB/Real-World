import { TaskStatus } from "generated/prisma";

export class updatedAtTaskDto {
    title: string;
    description: string;
    status: TaskStatus;
}