import {
  BadRequestException,
  ConflictException,
  Injectable,
  RequestTimeoutException,
} from '@nestjs/common';
import { CreatePostDto } from '../dtos/create-post.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Post } from '../post.entity';
import { Repository } from 'typeorm';
import { MetaOption } from 'src/meta-options/meta-option.entity';
import { UsersService } from 'src/users/providers/users.service';
import { TagsService } from 'src/tags/providers/tags.service';
import { PatchPostDto } from '../dtos/patch-post.dto';
import { Tag } from 'src/tags/tag.entity';
import { GetPostsDto } from '../dtos/get-post.dto';
import { PaginationProvider } from 'src/common/pagination/providers/pagination.provider';
import { Paginated } from 'src/common/pagination/interfaces/paginated.interface';
import { User } from 'src/users/user.entity';

@Injectable()
export class PostsService {
  constructor(
    private readonly usersSevice: UsersService,
    @InjectRepository(Post)
    private postRepository: Repository<Post>,
    @InjectRepository(MetaOption)
    private metaOptionRepository: Repository<MetaOption>,
    private readonly tagsSevice: TagsService,

    private readonly paginationProvider: PaginationProvider,
  ) {}
  public async findAll(postQuery: GetPostsDto): Promise<Paginated<Post>> {
    return await this.paginationProvider.paginateQuery(
      postQuery,
      this.postRepository,
    );
  }

  public async addPost(createPostDto: CreatePostDto, userId: string) {
    let tags: Tag[] = [];
    let author: User | null = null;
    try {
      tags = createPostDto.tags
        ? await this.tagsSevice.findMultipleTags(createPostDto.tags)
        : [];
      author = await this.usersSevice.findOneById(userId);
    } catch (error) {
      throw new ConflictException();
    }

    if (createPostDto.tags?.length !== tags.length) {
      throw new BadRequestException('Please check your tag ids');
    }

    if (author) {
      let post = this.postRepository.create({
        ...createPostDto,
        author,
        tags,
      });

      try {
        return await this.postRepository.save(post);
      } catch (error) {
        throw new ConflictException(error, {
          description: 'Ensure post slug is unique',
        });
      }
    }
  }

  public async delete(id: string) {
    await this.postRepository.delete(id);
    return { deleted: true, id };
  }

  public async update(patchPostDto: PatchPostDto) {
    let tags: Tag[] | null = null;
    let post: Post | null = null;

    try {
      tags = patchPostDto.tags
        ? await this.tagsSevice.findMultipleTags(patchPostDto.tags)
        : null;
    } catch (error) {
      throw new RequestTimeoutException('Unable to process your request');
    }

    if (!tags || tags.length !== patchPostDto.tags?.length) {
      throw new BadRequestException(
        'Please check your tag Ids and ensure they are correct',
      );
    }

    try {
      post = await this.postRepository.findOne({
        where: { id: patchPostDto.id },
      });
    } catch (error) {
      throw new RequestTimeoutException('Unable to process your request');
    }

    if (!post) {
      throw new BadRequestException(
        `Post with id ${patchPostDto.id} not found`,
      );
    }

    const { id, tags: _, metaOptions, ...updateFields } = patchPostDto;

    Object.assign(post, updateFields);

    if (tags) {
      post.tags = tags;
    }

    try {
      await this.postRepository.save(post);
    } catch (error) {
      throw new RequestTimeoutException('Unable to process your request');
    }

    return post;
  }
}
