import { Controller, Get, Post, Body, UseGuards, Delete, Param } from '@nestjs/common';
import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { RolesGuard } from '../roles/roles.guard';
import { Roles } from '../auth/roles.decorator';
@UseGuards(RolesGuard)
@Controller('posts')
export class PostsController {
  constructor(private postsService: PostsService) { }

  @Get()
  getPosts() {
    return this.postsService.getPosts();
  }

  @Post()
  createPost(@Body() body: CreatePostDto) {
    return this.postsService.createPost(body);
  }

  @Delete(':id')
  @Roles('admin')
  deletePost(@Param('id') id: string) {
    return `Post ${id} deleted`;
  }
}