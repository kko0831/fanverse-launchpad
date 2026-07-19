import { Injectable } from "@nestjs/common";
import { ContentRepository } from "./content.repository";
import { CreateCommentDto } from "./dto/create-comment.dto";
import { CreatePostDto } from "./dto/create-post.dto";
import { ListContentQueryDto } from "./dto/list-content-query.dto";
import { ListPostQueryDto } from "./dto/list-post-query.dto";

@Injectable()
export class ContentService {
  constructor(private readonly contentRepository: ContentRepository) {}

  async listContents(artistId: string, query: ListContentQueryDto) {
    const items = await this.contentRepository.listContents(artistId, query);
    return {
      ok: true,
      artistId,
      contentType: query.contentType ?? null,
      items,
      nextCursor: items.length > 0 ? items[items.length - 1].id : null,
    };
  }

  async getContent(artistId: string, contentId: string) {
    const item = await this.contentRepository.getContent(contentId);
    return {
      ok: !!item,
      artistId,
      contentId,
      item,
    };
  }

  async listPosts(artistId: string, query: ListPostQueryDto) {
    const items = await this.contentRepository.listPosts(artistId, query);
    return {
      ok: true,
      artistId,
      cursor: query.cursor ?? null,
      items,
      nextCursor: items.length > 0 ? items[items.length - 1].id : null,
    };
  }

  async createPost(artistId: string, dto: CreatePostDto) {
    const post = await this.contentRepository.createPost(artistId, dto);
    return {
      ok: true,
      artistId,
      postId: post.id,
      body: post.body,
    };
  }

  async getPost(artistId: string, postId: string) {
    const item = await this.contentRepository.getPost(postId);
    return {
      ok: !!item,
      artistId,
      postId,
      item,
    };
  }

  async listComments(postId: string, cursor?: string) {
    const items = await this.contentRepository.listComments(postId, cursor);
    return {
      ok: true,
      postId,
      cursor: cursor ?? null,
      items,
      nextCursor: items.length > 0 ? items[items.length - 1].id : null,
    };
  }

  async createComment(postId: string, dto: CreateCommentDto) {
    const comment = await this.contentRepository.createComment(postId, dto);
    return {
      ok: true,
      postId,
      commentId: comment.id,
      body: comment.body,
      authorUserId: comment.authorUserId,
    };
  }
}
