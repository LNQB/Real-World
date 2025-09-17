import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { updatedAtTaskDto } from './dto/update-task.dto';
import { TaskStatus } from 'generated/prisma';
import { normalize } from 'path';

@Injectable()
export class TaskService {
    constructor(private prisma: PrismaService) { }
    getAllBooks(): Promise<any> {
        return this.prisma.task.findMany();
    }

    getTaskById(id: number): Promise<any> {
        return this.prisma.task.findUnique({
            where: { id },
        });
    }

    async createTask(body: CreateTaskDto): Promise<any> {
        await this.prisma.task.create({
            data: {
                title: body.title,
                description: body.description,
                status: body.status,
                createdAt: body.createdAt
            },
        });
        return {
            message: 'Task created successfully',
            task: body
        };
    }

    async updateTask(id: number, body: Partial<updatedAtTaskDto>): Promise<any> {
        let normalizedStatus;
        if (body.status) {
            normalizedStatus = body.status.toString().toUpperCase() as TaskStatus;
        }
        await this.prisma.task.update({
            where: { id },
            data: {
                ...body,
                status: normalizedStatus,
                updatedAt: new Date(),
            }
        });
        return {
            message: `Task with id ${id} has been updated.`
        };
    }

    async deleteTask(id: number): Promise<any> {
        await this.prisma.task.delete({
            where: { id },
        });
        return { message: `Task with id ${id} has been deleted.` };
    }

    getTaskByStatus(status: TaskStatus): Promise<any> {
        const normalizedStatus = status.toUpperCase() as TaskStatus;
        return this.prisma.task.findMany({
            where: { status: normalizedStatus },
        });
    }
}
