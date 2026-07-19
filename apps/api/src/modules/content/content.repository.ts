import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma.service";
import { CreateCommentDto } from "./dto/create-comment.dto";
import { CreatePostDto } from "./dto/create-post.dto";
import { ListContentQueryDto } from "./dto/list-content-query.dto";
import { ListPostQueryDto } from "./dto/list-post-query.dto";

@Injectable()
export class ContentRepository {
  constructor(private readonly prisma: PrismaService) {}

  listContents(artistId: string, query: ListContentQueryDto) {
    return this.prisma.artistContent.findMany({
      where: {
        artistId,
        contentType: query.contentType,
      },
      orderBy: { publishedAt: "desc" },
      take: 20,
      skip: query.cursor ? 1 : 0,
      cursor: query.cursor ? { id: query.cursor } : undefined,
    });
  }

  getContent(contentId: string) {
    return this.prisma.artistContent.findUnique({
      where: { id: contentId },
    });
  }

  listPosts(artistId: string, query: ListPostQueryDto) {
    return this.prisma.artistPost.findMany({
      where: { artistId },
      orderBy: { createdAt: "desc" },
      take: 20,
      skip: query.cursor ? 1 : 0,
      cursor: query.cursor ? { id: query.cursor } : undefined,
    });
  }

  createPost(artistId: string, dto: CreatePostDto) {
    return this.prisma.artistPost.create({
      data: {
        artistId,
        body: dto.body,
        authorType: dto.authorType,
        authorUserId: dto.authorUserId,
      },
    });
  }

  getPost(postId: string) {
    return this.prisma.artistPost.findUnique({
      where: { id: postId },
    });
  }

  listComments(postId: string, cursor?: string) {
    return this.prisma.postComment.findMany({
      where: { postId },
      orderBy: { createdAt: "desc" },
      take: 30,
      skip: cursor ? 1 : 0,
      cursor: cursor ? { id: cursor } : undefined,
    });
  }

  async createComment(postId: string, dto: CreateCommentDto) {
    const comment = await this.prisma.postComment.create({
      data: {
        postId,
        authorUserId: dto.authorUserId,
        body: dto.body,
      },
    });

    await this.prisma.artistPost.update({
      where: { id: postId },
      data: {
        commentCount: { increment: 1 },
      },
    });

    return comment;
  }
}
