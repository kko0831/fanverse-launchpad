import { Body, Controller, Get, Param, Post, Query } from "@nestjs/common";
import { ContentService } from "./content.service";
import { CreateCommentDto } from "./dto/create-comment.dto";
import { CreatePostDto } from "./dto/create-post.dto";
import { ListContentQueryDto } from "./dto/list-content-query.dto";
import { ListPostQueryDto } from "./dto/list-post-query.dto";

@Controller("artists/:artistId")
export class ContentController {
  constructor(private readonly contentService: ContentService) {}

  @Get("contents")
  listContents(
    @Param("artistId") artistId: string,
    @Query() query: ListContentQueryDto,
  ) {
    return this.contentService.listContents(artistId, query);
  }

  @Get("contents/:contentId")
  getContent(
    @Param("artistId") artistId: string,
    @Param("contentId") contentId: string,
  ) {
    return this.contentService.getContent(artistId, contentId);
  }

  @Get("posts")
  listPosts(
    @Param("artistId") artistId: string,
    @Query() query: ListPostQueryDto,
  ) {
    return this.contentService.listPosts(artistId, query);
  }

  @Post("posts")
  createPost(@Param("artistId") artistId: string, @Body() dto: CreatePostDto) {
    return this.contentService.createPost(artistId, dto);
  }

  @Get("posts/:postId")
  getPost(
    @Param("artistId") artistId: string,
    @Param("postId") postId: string,
  ) {
    return this.contentService.getPost(artistId, postId);
  }

  @Get("posts/:postId/comments")
  listComments(
    @Param("postId") postId: string,
    @Query("cursor") cursor?: string,
  ) {
    return this.contentService.listComments(postId, cursor);
  }

  @Post("posts/:postId/comments")
  createComment(
    @Param("postId") postId: string,
    @Body() dto: CreateCommentDto,
  ) {
    return this.contentService.createComment(postId, dto);
  }
}
