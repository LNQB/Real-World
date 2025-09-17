import { Body, Controller, Delete, Get, Param, Post, Put, UsePipes, ValidationPipe } from '@nestjs/common';
import { TaskService } from './task.service';
import { CreateTaskDto } from './dto/create-task.dto';
import * as bcrypt from 'bcrypt';
import { updatedAtTaskDto } from './dto/update-task.dto';


@Controller()
@UsePipes(new ValidationPipe({ transform: true }))
export class TaskController {
    constructor(private readonly taskService: TaskService) { }
    @Get('listingtasks')
    getAllBooks() {
        return this.taskService.getAllBooks();
    }

    @Get(':id')
    getTaskById(@Param('id') id: string) {
        return this.taskService.getTaskById(+id);
    }

    @Post('createtask')
    createTask(@Body() body: CreateTaskDto) {
        return this.taskService.createTask(body);
    }

    @Put('updatetask/:id')
    updateTask(@Param('id') id: string, @Body() body: updatedAtTaskDto) {
        return this.taskService.updateTask(+id, body);
    }

    @Delete('deletetask/:id')
    deleteTask(@Param('id') id: string) {
        return this.taskService.deleteTask(+id);
    }

    @Get('status/:status')
    getTaskByStatus(@Param('status') status: string) {
        return this.taskService.getTaskByStatus(status as any);
    }
}
