import { Injectable } from '@nestjs/common';

@Injectable()
export class PostsService {
  private posts :any[] = [];

  getPosts() {
    return this.posts;
  }

  createPost(post: any) {
    this.posts.push(post);
    return post;
  }
}