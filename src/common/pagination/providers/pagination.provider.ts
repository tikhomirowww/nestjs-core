import { Inject, Injectable } from '@nestjs/common';
import { REQUEST } from '@nestjs/core';
import { PaginationQueryDto } from '../dtos/pagination-query.dto';
import { ObjectLiteral, Repository } from 'typeorm';
import type { Request } from 'express';
import { Paginated } from '../interfaces/paginated.interface';

@Injectable()
export class PaginationProvider {
  constructor(
    @Inject(REQUEST)
    private readonly request: Request,
  ) {}
  public async paginateQuery<T extends ObjectLiteral>(
    paginationQuery: PaginationQueryDto,
    repository: Repository<T>,
  ): Promise<Paginated<T>> {
    const { limit = 10, page = 1 } = paginationQuery;
    let results = await repository.find({
      take: limit,
      skip: (page - 1) * limit,
    });

    const baseURL =
      this.request.protocol + '://' + this.request.headers.host + '/';

    const newUrl = new URL(this.request.url, baseURL);
    console.log(newUrl);

    const totalItems = await repository.count();
    const totalPages = Math.ceil(totalItems / (paginationQuery.limit || 5));
    const nextPage = page === totalPages ? page : page + 1;

    const prevPage = page === 1 ? page : page - 1;

    const finalResponse: Paginated<T> = {
      data: results,
      meta: {
        itemsPerPage: {
          currentPage: page,
          itemsPerPage: limit,
          totalItems,
          totalPages,
        },
        links: {
          first: `${newUrl.origin}${newUrl.pathname}?limit=${limit}&page=1`,
          last: `${newUrl.origin}${newUrl.pathname}?limit=${limit}&page=${totalPages}`,
          current: `${newUrl.origin}${newUrl.pathname}?limit=${limit}&page=${page}`,
          next: `${newUrl.origin}${newUrl.pathname}?limit=${limit}&page=${nextPage}`,
          previous: `${newUrl.origin}${newUrl.pathname}?limit=${limit}&page=${prevPage}`,
        },
      },
    };

    return finalResponse;
  }
}
