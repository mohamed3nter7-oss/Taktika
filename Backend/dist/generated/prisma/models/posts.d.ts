import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type postsModel = runtime.Types.Result.DefaultSelection<Prisma.$postsPayload>;
export type AggregatePosts = {
    _count: PostsCountAggregateOutputType | null;
    _min: PostsMinAggregateOutputType | null;
    _max: PostsMaxAggregateOutputType | null;
};
export type PostsMinAggregateOutputType = {
    id: string | null;
    author_id: string | null;
    content_text: string | null;
    image_url: string | null;
    created_at: Date | null;
};
export type PostsMaxAggregateOutputType = {
    id: string | null;
    author_id: string | null;
    content_text: string | null;
    image_url: string | null;
    created_at: Date | null;
};
export type PostsCountAggregateOutputType = {
    id: number;
    author_id: number;
    content_text: number;
    image_url: number;
    created_at: number;
    _all: number;
};
export type PostsMinAggregateInputType = {
    id?: true;
    author_id?: true;
    content_text?: true;
    image_url?: true;
    created_at?: true;
};
export type PostsMaxAggregateInputType = {
    id?: true;
    author_id?: true;
    content_text?: true;
    image_url?: true;
    created_at?: true;
};
export type PostsCountAggregateInputType = {
    id?: true;
    author_id?: true;
    content_text?: true;
    image_url?: true;
    created_at?: true;
    _all?: true;
};
export type PostsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.postsWhereInput;
    orderBy?: Prisma.postsOrderByWithRelationInput | Prisma.postsOrderByWithRelationInput[];
    cursor?: Prisma.postsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PostsCountAggregateInputType;
    _min?: PostsMinAggregateInputType;
    _max?: PostsMaxAggregateInputType;
};
export type GetPostsAggregateType<T extends PostsAggregateArgs> = {
    [P in keyof T & keyof AggregatePosts]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePosts[P]> : Prisma.GetScalarType<T[P], AggregatePosts[P]>;
};
export type postsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.postsWhereInput;
    orderBy?: Prisma.postsOrderByWithAggregationInput | Prisma.postsOrderByWithAggregationInput[];
    by: Prisma.PostsScalarFieldEnum[] | Prisma.PostsScalarFieldEnum;
    having?: Prisma.postsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PostsCountAggregateInputType | true;
    _min?: PostsMinAggregateInputType;
    _max?: PostsMaxAggregateInputType;
};
export type PostsGroupByOutputType = {
    id: string;
    author_id: string;
    content_text: string | null;
    image_url: string | null;
    created_at: Date;
    _count: PostsCountAggregateOutputType | null;
    _min: PostsMinAggregateOutputType | null;
    _max: PostsMaxAggregateOutputType | null;
};
export type GetPostsGroupByPayload<T extends postsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PostsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PostsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PostsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PostsGroupByOutputType[P]>;
}>>;
export type postsWhereInput = {
    AND?: Prisma.postsWhereInput | Prisma.postsWhereInput[];
    OR?: Prisma.postsWhereInput[];
    NOT?: Prisma.postsWhereInput | Prisma.postsWhereInput[];
    id?: Prisma.UuidFilter<"posts"> | string;
    author_id?: Prisma.UuidFilter<"posts"> | string;
    content_text?: Prisma.StringNullableFilter<"posts"> | string | null;
    image_url?: Prisma.StringNullableFilter<"posts"> | string | null;
    created_at?: Prisma.DateTimeFilter<"posts"> | Date | string;
    comments?: Prisma.CommentsListRelationFilter;
    post_likes?: Prisma.Post_likesListRelationFilter;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    saved_posts?: Prisma.Saved_postsListRelationFilter;
};
export type postsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    author_id?: Prisma.SortOrder;
    content_text?: Prisma.SortOrderInput | Prisma.SortOrder;
    image_url?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    comments?: Prisma.commentsOrderByRelationAggregateInput;
    post_likes?: Prisma.post_likesOrderByRelationAggregateInput;
    users?: Prisma.usersOrderByWithRelationInput;
    saved_posts?: Prisma.saved_postsOrderByRelationAggregateInput;
};
export type postsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.postsWhereInput | Prisma.postsWhereInput[];
    OR?: Prisma.postsWhereInput[];
    NOT?: Prisma.postsWhereInput | Prisma.postsWhereInput[];
    author_id?: Prisma.UuidFilter<"posts"> | string;
    content_text?: Prisma.StringNullableFilter<"posts"> | string | null;
    image_url?: Prisma.StringNullableFilter<"posts"> | string | null;
    created_at?: Prisma.DateTimeFilter<"posts"> | Date | string;
    comments?: Prisma.CommentsListRelationFilter;
    post_likes?: Prisma.Post_likesListRelationFilter;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    saved_posts?: Prisma.Saved_postsListRelationFilter;
}, "id">;
export type postsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    author_id?: Prisma.SortOrder;
    content_text?: Prisma.SortOrderInput | Prisma.SortOrder;
    image_url?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    _count?: Prisma.postsCountOrderByAggregateInput;
    _max?: Prisma.postsMaxOrderByAggregateInput;
    _min?: Prisma.postsMinOrderByAggregateInput;
};
export type postsScalarWhereWithAggregatesInput = {
    AND?: Prisma.postsScalarWhereWithAggregatesInput | Prisma.postsScalarWhereWithAggregatesInput[];
    OR?: Prisma.postsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.postsScalarWhereWithAggregatesInput | Prisma.postsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"posts"> | string;
    author_id?: Prisma.UuidWithAggregatesFilter<"posts"> | string;
    content_text?: Prisma.StringNullableWithAggregatesFilter<"posts"> | string | null;
    image_url?: Prisma.StringNullableWithAggregatesFilter<"posts"> | string | null;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"posts"> | Date | string;
};
export type postsCreateInput = {
    id?: string;
    content_text?: string | null;
    image_url?: string | null;
    created_at?: Date | string;
    comments?: Prisma.commentsCreateNestedManyWithoutPostsInput;
    post_likes?: Prisma.post_likesCreateNestedManyWithoutPostsInput;
    users: Prisma.usersCreateNestedOneWithoutPostsInput;
    saved_posts?: Prisma.saved_postsCreateNestedManyWithoutPostsInput;
};
export type postsUncheckedCreateInput = {
    id?: string;
    author_id: string;
    content_text?: string | null;
    image_url?: string | null;
    created_at?: Date | string;
    comments?: Prisma.commentsUncheckedCreateNestedManyWithoutPostsInput;
    post_likes?: Prisma.post_likesUncheckedCreateNestedManyWithoutPostsInput;
    saved_posts?: Prisma.saved_postsUncheckedCreateNestedManyWithoutPostsInput;
};
export type postsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    image_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    comments?: Prisma.commentsUpdateManyWithoutPostsNestedInput;
    post_likes?: Prisma.post_likesUpdateManyWithoutPostsNestedInput;
    users?: Prisma.usersUpdateOneRequiredWithoutPostsNestedInput;
    saved_posts?: Prisma.saved_postsUpdateManyWithoutPostsNestedInput;
};
export type postsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    author_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    image_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    comments?: Prisma.commentsUncheckedUpdateManyWithoutPostsNestedInput;
    post_likes?: Prisma.post_likesUncheckedUpdateManyWithoutPostsNestedInput;
    saved_posts?: Prisma.saved_postsUncheckedUpdateManyWithoutPostsNestedInput;
};
export type postsCreateManyInput = {
    id?: string;
    author_id: string;
    content_text?: string | null;
    image_url?: string | null;
    created_at?: Date | string;
};
export type postsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    image_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type postsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    author_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    image_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PostsScalarRelationFilter = {
    is?: Prisma.postsWhereInput;
    isNot?: Prisma.postsWhereInput;
};
export type postsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    author_id?: Prisma.SortOrder;
    content_text?: Prisma.SortOrder;
    image_url?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type postsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    author_id?: Prisma.SortOrder;
    content_text?: Prisma.SortOrder;
    image_url?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type postsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    author_id?: Prisma.SortOrder;
    content_text?: Prisma.SortOrder;
    image_url?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type PostsListRelationFilter = {
    every?: Prisma.postsWhereInput;
    some?: Prisma.postsWhereInput;
    none?: Prisma.postsWhereInput;
};
export type postsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type postsCreateNestedOneWithoutCommentsInput = {
    create?: Prisma.XOR<Prisma.postsCreateWithoutCommentsInput, Prisma.postsUncheckedCreateWithoutCommentsInput>;
    connectOrCreate?: Prisma.postsCreateOrConnectWithoutCommentsInput;
    connect?: Prisma.postsWhereUniqueInput;
};
export type postsUpdateOneRequiredWithoutCommentsNestedInput = {
    create?: Prisma.XOR<Prisma.postsCreateWithoutCommentsInput, Prisma.postsUncheckedCreateWithoutCommentsInput>;
    connectOrCreate?: Prisma.postsCreateOrConnectWithoutCommentsInput;
    upsert?: Prisma.postsUpsertWithoutCommentsInput;
    connect?: Prisma.postsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.postsUpdateToOneWithWhereWithoutCommentsInput, Prisma.postsUpdateWithoutCommentsInput>, Prisma.postsUncheckedUpdateWithoutCommentsInput>;
};
export type postsCreateNestedOneWithoutPost_likesInput = {
    create?: Prisma.XOR<Prisma.postsCreateWithoutPost_likesInput, Prisma.postsUncheckedCreateWithoutPost_likesInput>;
    connectOrCreate?: Prisma.postsCreateOrConnectWithoutPost_likesInput;
    connect?: Prisma.postsWhereUniqueInput;
};
export type postsUpdateOneRequiredWithoutPost_likesNestedInput = {
    create?: Prisma.XOR<Prisma.postsCreateWithoutPost_likesInput, Prisma.postsUncheckedCreateWithoutPost_likesInput>;
    connectOrCreate?: Prisma.postsCreateOrConnectWithoutPost_likesInput;
    upsert?: Prisma.postsUpsertWithoutPost_likesInput;
    connect?: Prisma.postsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.postsUpdateToOneWithWhereWithoutPost_likesInput, Prisma.postsUpdateWithoutPost_likesInput>, Prisma.postsUncheckedUpdateWithoutPost_likesInput>;
};
export type postsCreateNestedOneWithoutSaved_postsInput = {
    create?: Prisma.XOR<Prisma.postsCreateWithoutSaved_postsInput, Prisma.postsUncheckedCreateWithoutSaved_postsInput>;
    connectOrCreate?: Prisma.postsCreateOrConnectWithoutSaved_postsInput;
    connect?: Prisma.postsWhereUniqueInput;
};
export type postsUpdateOneRequiredWithoutSaved_postsNestedInput = {
    create?: Prisma.XOR<Prisma.postsCreateWithoutSaved_postsInput, Prisma.postsUncheckedCreateWithoutSaved_postsInput>;
    connectOrCreate?: Prisma.postsCreateOrConnectWithoutSaved_postsInput;
    upsert?: Prisma.postsUpsertWithoutSaved_postsInput;
    connect?: Prisma.postsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.postsUpdateToOneWithWhereWithoutSaved_postsInput, Prisma.postsUpdateWithoutSaved_postsInput>, Prisma.postsUncheckedUpdateWithoutSaved_postsInput>;
};
export type postsCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.postsCreateWithoutUsersInput, Prisma.postsUncheckedCreateWithoutUsersInput> | Prisma.postsCreateWithoutUsersInput[] | Prisma.postsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.postsCreateOrConnectWithoutUsersInput | Prisma.postsCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.postsCreateManyUsersInputEnvelope;
    connect?: Prisma.postsWhereUniqueInput | Prisma.postsWhereUniqueInput[];
};
export type postsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.postsCreateWithoutUsersInput, Prisma.postsUncheckedCreateWithoutUsersInput> | Prisma.postsCreateWithoutUsersInput[] | Prisma.postsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.postsCreateOrConnectWithoutUsersInput | Prisma.postsCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.postsCreateManyUsersInputEnvelope;
    connect?: Prisma.postsWhereUniqueInput | Prisma.postsWhereUniqueInput[];
};
export type postsUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.postsCreateWithoutUsersInput, Prisma.postsUncheckedCreateWithoutUsersInput> | Prisma.postsCreateWithoutUsersInput[] | Prisma.postsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.postsCreateOrConnectWithoutUsersInput | Prisma.postsCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.postsUpsertWithWhereUniqueWithoutUsersInput | Prisma.postsUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.postsCreateManyUsersInputEnvelope;
    set?: Prisma.postsWhereUniqueInput | Prisma.postsWhereUniqueInput[];
    disconnect?: Prisma.postsWhereUniqueInput | Prisma.postsWhereUniqueInput[];
    delete?: Prisma.postsWhereUniqueInput | Prisma.postsWhereUniqueInput[];
    connect?: Prisma.postsWhereUniqueInput | Prisma.postsWhereUniqueInput[];
    update?: Prisma.postsUpdateWithWhereUniqueWithoutUsersInput | Prisma.postsUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.postsUpdateManyWithWhereWithoutUsersInput | Prisma.postsUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.postsScalarWhereInput | Prisma.postsScalarWhereInput[];
};
export type postsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.postsCreateWithoutUsersInput, Prisma.postsUncheckedCreateWithoutUsersInput> | Prisma.postsCreateWithoutUsersInput[] | Prisma.postsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.postsCreateOrConnectWithoutUsersInput | Prisma.postsCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.postsUpsertWithWhereUniqueWithoutUsersInput | Prisma.postsUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.postsCreateManyUsersInputEnvelope;
    set?: Prisma.postsWhereUniqueInput | Prisma.postsWhereUniqueInput[];
    disconnect?: Prisma.postsWhereUniqueInput | Prisma.postsWhereUniqueInput[];
    delete?: Prisma.postsWhereUniqueInput | Prisma.postsWhereUniqueInput[];
    connect?: Prisma.postsWhereUniqueInput | Prisma.postsWhereUniqueInput[];
    update?: Prisma.postsUpdateWithWhereUniqueWithoutUsersInput | Prisma.postsUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.postsUpdateManyWithWhereWithoutUsersInput | Prisma.postsUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.postsScalarWhereInput | Prisma.postsScalarWhereInput[];
};
export type postsCreateWithoutCommentsInput = {
    id?: string;
    content_text?: string | null;
    image_url?: string | null;
    created_at?: Date | string;
    post_likes?: Prisma.post_likesCreateNestedManyWithoutPostsInput;
    users: Prisma.usersCreateNestedOneWithoutPostsInput;
    saved_posts?: Prisma.saved_postsCreateNestedManyWithoutPostsInput;
};
export type postsUncheckedCreateWithoutCommentsInput = {
    id?: string;
    author_id: string;
    content_text?: string | null;
    image_url?: string | null;
    created_at?: Date | string;
    post_likes?: Prisma.post_likesUncheckedCreateNestedManyWithoutPostsInput;
    saved_posts?: Prisma.saved_postsUncheckedCreateNestedManyWithoutPostsInput;
};
export type postsCreateOrConnectWithoutCommentsInput = {
    where: Prisma.postsWhereUniqueInput;
    create: Prisma.XOR<Prisma.postsCreateWithoutCommentsInput, Prisma.postsUncheckedCreateWithoutCommentsInput>;
};
export type postsUpsertWithoutCommentsInput = {
    update: Prisma.XOR<Prisma.postsUpdateWithoutCommentsInput, Prisma.postsUncheckedUpdateWithoutCommentsInput>;
    create: Prisma.XOR<Prisma.postsCreateWithoutCommentsInput, Prisma.postsUncheckedCreateWithoutCommentsInput>;
    where?: Prisma.postsWhereInput;
};
export type postsUpdateToOneWithWhereWithoutCommentsInput = {
    where?: Prisma.postsWhereInput;
    data: Prisma.XOR<Prisma.postsUpdateWithoutCommentsInput, Prisma.postsUncheckedUpdateWithoutCommentsInput>;
};
export type postsUpdateWithoutCommentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    image_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    post_likes?: Prisma.post_likesUpdateManyWithoutPostsNestedInput;
    users?: Prisma.usersUpdateOneRequiredWithoutPostsNestedInput;
    saved_posts?: Prisma.saved_postsUpdateManyWithoutPostsNestedInput;
};
export type postsUncheckedUpdateWithoutCommentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    author_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    image_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    post_likes?: Prisma.post_likesUncheckedUpdateManyWithoutPostsNestedInput;
    saved_posts?: Prisma.saved_postsUncheckedUpdateManyWithoutPostsNestedInput;
};
export type postsCreateWithoutPost_likesInput = {
    id?: string;
    content_text?: string | null;
    image_url?: string | null;
    created_at?: Date | string;
    comments?: Prisma.commentsCreateNestedManyWithoutPostsInput;
    users: Prisma.usersCreateNestedOneWithoutPostsInput;
    saved_posts?: Prisma.saved_postsCreateNestedManyWithoutPostsInput;
};
export type postsUncheckedCreateWithoutPost_likesInput = {
    id?: string;
    author_id: string;
    content_text?: string | null;
    image_url?: string | null;
    created_at?: Date | string;
    comments?: Prisma.commentsUncheckedCreateNestedManyWithoutPostsInput;
    saved_posts?: Prisma.saved_postsUncheckedCreateNestedManyWithoutPostsInput;
};
export type postsCreateOrConnectWithoutPost_likesInput = {
    where: Prisma.postsWhereUniqueInput;
    create: Prisma.XOR<Prisma.postsCreateWithoutPost_likesInput, Prisma.postsUncheckedCreateWithoutPost_likesInput>;
};
export type postsUpsertWithoutPost_likesInput = {
    update: Prisma.XOR<Prisma.postsUpdateWithoutPost_likesInput, Prisma.postsUncheckedUpdateWithoutPost_likesInput>;
    create: Prisma.XOR<Prisma.postsCreateWithoutPost_likesInput, Prisma.postsUncheckedCreateWithoutPost_likesInput>;
    where?: Prisma.postsWhereInput;
};
export type postsUpdateToOneWithWhereWithoutPost_likesInput = {
    where?: Prisma.postsWhereInput;
    data: Prisma.XOR<Prisma.postsUpdateWithoutPost_likesInput, Prisma.postsUncheckedUpdateWithoutPost_likesInput>;
};
export type postsUpdateWithoutPost_likesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    image_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    comments?: Prisma.commentsUpdateManyWithoutPostsNestedInput;
    users?: Prisma.usersUpdateOneRequiredWithoutPostsNestedInput;
    saved_posts?: Prisma.saved_postsUpdateManyWithoutPostsNestedInput;
};
export type postsUncheckedUpdateWithoutPost_likesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    author_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    image_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    comments?: Prisma.commentsUncheckedUpdateManyWithoutPostsNestedInput;
    saved_posts?: Prisma.saved_postsUncheckedUpdateManyWithoutPostsNestedInput;
};
export type postsCreateWithoutSaved_postsInput = {
    id?: string;
    content_text?: string | null;
    image_url?: string | null;
    created_at?: Date | string;
    comments?: Prisma.commentsCreateNestedManyWithoutPostsInput;
    post_likes?: Prisma.post_likesCreateNestedManyWithoutPostsInput;
    users: Prisma.usersCreateNestedOneWithoutPostsInput;
};
export type postsUncheckedCreateWithoutSaved_postsInput = {
    id?: string;
    author_id: string;
    content_text?: string | null;
    image_url?: string | null;
    created_at?: Date | string;
    comments?: Prisma.commentsUncheckedCreateNestedManyWithoutPostsInput;
    post_likes?: Prisma.post_likesUncheckedCreateNestedManyWithoutPostsInput;
};
export type postsCreateOrConnectWithoutSaved_postsInput = {
    where: Prisma.postsWhereUniqueInput;
    create: Prisma.XOR<Prisma.postsCreateWithoutSaved_postsInput, Prisma.postsUncheckedCreateWithoutSaved_postsInput>;
};
export type postsUpsertWithoutSaved_postsInput = {
    update: Prisma.XOR<Prisma.postsUpdateWithoutSaved_postsInput, Prisma.postsUncheckedUpdateWithoutSaved_postsInput>;
    create: Prisma.XOR<Prisma.postsCreateWithoutSaved_postsInput, Prisma.postsUncheckedCreateWithoutSaved_postsInput>;
    where?: Prisma.postsWhereInput;
};
export type postsUpdateToOneWithWhereWithoutSaved_postsInput = {
    where?: Prisma.postsWhereInput;
    data: Prisma.XOR<Prisma.postsUpdateWithoutSaved_postsInput, Prisma.postsUncheckedUpdateWithoutSaved_postsInput>;
};
export type postsUpdateWithoutSaved_postsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    image_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    comments?: Prisma.commentsUpdateManyWithoutPostsNestedInput;
    post_likes?: Prisma.post_likesUpdateManyWithoutPostsNestedInput;
    users?: Prisma.usersUpdateOneRequiredWithoutPostsNestedInput;
};
export type postsUncheckedUpdateWithoutSaved_postsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    author_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    image_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    comments?: Prisma.commentsUncheckedUpdateManyWithoutPostsNestedInput;
    post_likes?: Prisma.post_likesUncheckedUpdateManyWithoutPostsNestedInput;
};
export type postsCreateWithoutUsersInput = {
    id?: string;
    content_text?: string | null;
    image_url?: string | null;
    created_at?: Date | string;
    comments?: Prisma.commentsCreateNestedManyWithoutPostsInput;
    post_likes?: Prisma.post_likesCreateNestedManyWithoutPostsInput;
    saved_posts?: Prisma.saved_postsCreateNestedManyWithoutPostsInput;
};
export type postsUncheckedCreateWithoutUsersInput = {
    id?: string;
    content_text?: string | null;
    image_url?: string | null;
    created_at?: Date | string;
    comments?: Prisma.commentsUncheckedCreateNestedManyWithoutPostsInput;
    post_likes?: Prisma.post_likesUncheckedCreateNestedManyWithoutPostsInput;
    saved_posts?: Prisma.saved_postsUncheckedCreateNestedManyWithoutPostsInput;
};
export type postsCreateOrConnectWithoutUsersInput = {
    where: Prisma.postsWhereUniqueInput;
    create: Prisma.XOR<Prisma.postsCreateWithoutUsersInput, Prisma.postsUncheckedCreateWithoutUsersInput>;
};
export type postsCreateManyUsersInputEnvelope = {
    data: Prisma.postsCreateManyUsersInput | Prisma.postsCreateManyUsersInput[];
    skipDuplicates?: boolean;
};
export type postsUpsertWithWhereUniqueWithoutUsersInput = {
    where: Prisma.postsWhereUniqueInput;
    update: Prisma.XOR<Prisma.postsUpdateWithoutUsersInput, Prisma.postsUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.postsCreateWithoutUsersInput, Prisma.postsUncheckedCreateWithoutUsersInput>;
};
export type postsUpdateWithWhereUniqueWithoutUsersInput = {
    where: Prisma.postsWhereUniqueInput;
    data: Prisma.XOR<Prisma.postsUpdateWithoutUsersInput, Prisma.postsUncheckedUpdateWithoutUsersInput>;
};
export type postsUpdateManyWithWhereWithoutUsersInput = {
    where: Prisma.postsScalarWhereInput;
    data: Prisma.XOR<Prisma.postsUpdateManyMutationInput, Prisma.postsUncheckedUpdateManyWithoutUsersInput>;
};
export type postsScalarWhereInput = {
    AND?: Prisma.postsScalarWhereInput | Prisma.postsScalarWhereInput[];
    OR?: Prisma.postsScalarWhereInput[];
    NOT?: Prisma.postsScalarWhereInput | Prisma.postsScalarWhereInput[];
    id?: Prisma.UuidFilter<"posts"> | string;
    author_id?: Prisma.UuidFilter<"posts"> | string;
    content_text?: Prisma.StringNullableFilter<"posts"> | string | null;
    image_url?: Prisma.StringNullableFilter<"posts"> | string | null;
    created_at?: Prisma.DateTimeFilter<"posts"> | Date | string;
};
export type postsCreateManyUsersInput = {
    id?: string;
    content_text?: string | null;
    image_url?: string | null;
    created_at?: Date | string;
};
export type postsUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    image_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    comments?: Prisma.commentsUpdateManyWithoutPostsNestedInput;
    post_likes?: Prisma.post_likesUpdateManyWithoutPostsNestedInput;
    saved_posts?: Prisma.saved_postsUpdateManyWithoutPostsNestedInput;
};
export type postsUncheckedUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    image_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    comments?: Prisma.commentsUncheckedUpdateManyWithoutPostsNestedInput;
    post_likes?: Prisma.post_likesUncheckedUpdateManyWithoutPostsNestedInput;
    saved_posts?: Prisma.saved_postsUncheckedUpdateManyWithoutPostsNestedInput;
};
export type postsUncheckedUpdateManyWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content_text?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    image_url?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PostsCountOutputType = {
    comments: number;
    post_likes: number;
    saved_posts: number;
};
export type PostsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    comments?: boolean | PostsCountOutputTypeCountCommentsArgs;
    post_likes?: boolean | PostsCountOutputTypeCountPost_likesArgs;
    saved_posts?: boolean | PostsCountOutputTypeCountSaved_postsArgs;
};
export type PostsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PostsCountOutputTypeSelect<ExtArgs> | null;
};
export type PostsCountOutputTypeCountCommentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.commentsWhereInput;
};
export type PostsCountOutputTypeCountPost_likesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.post_likesWhereInput;
};
export type PostsCountOutputTypeCountSaved_postsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.saved_postsWhereInput;
};
export type postsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    author_id?: boolean;
    content_text?: boolean;
    image_url?: boolean;
    created_at?: boolean;
    comments?: boolean | Prisma.posts$commentsArgs<ExtArgs>;
    post_likes?: boolean | Prisma.posts$post_likesArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    saved_posts?: boolean | Prisma.posts$saved_postsArgs<ExtArgs>;
    _count?: boolean | Prisma.PostsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["posts"]>;
export type postsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    author_id?: boolean;
    content_text?: boolean;
    image_url?: boolean;
    created_at?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["posts"]>;
export type postsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    author_id?: boolean;
    content_text?: boolean;
    image_url?: boolean;
    created_at?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["posts"]>;
export type postsSelectScalar = {
    id?: boolean;
    author_id?: boolean;
    content_text?: boolean;
    image_url?: boolean;
    created_at?: boolean;
};
export type postsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "author_id" | "content_text" | "image_url" | "created_at", ExtArgs["result"]["posts"]>;
export type postsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    comments?: boolean | Prisma.posts$commentsArgs<ExtArgs>;
    post_likes?: boolean | Prisma.posts$post_likesArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    saved_posts?: boolean | Prisma.posts$saved_postsArgs<ExtArgs>;
    _count?: boolean | Prisma.PostsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type postsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type postsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type $postsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "posts";
    objects: {
        comments: Prisma.$commentsPayload<ExtArgs>[];
        post_likes: Prisma.$post_likesPayload<ExtArgs>[];
        users: Prisma.$usersPayload<ExtArgs>;
        saved_posts: Prisma.$saved_postsPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        author_id: string;
        content_text: string | null;
        image_url: string | null;
        created_at: Date;
    }, ExtArgs["result"]["posts"]>;
    composites: {};
};
export type postsGetPayload<S extends boolean | null | undefined | postsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$postsPayload, S>;
export type postsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<postsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PostsCountAggregateInputType | true;
};
export interface postsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['posts'];
        meta: {
            name: 'posts';
        };
    };
    findUnique<T extends postsFindUniqueArgs>(args: Prisma.SelectSubset<T, postsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__postsClient<runtime.Types.Result.GetResult<Prisma.$postsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends postsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, postsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__postsClient<runtime.Types.Result.GetResult<Prisma.$postsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends postsFindFirstArgs>(args?: Prisma.SelectSubset<T, postsFindFirstArgs<ExtArgs>>): Prisma.Prisma__postsClient<runtime.Types.Result.GetResult<Prisma.$postsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends postsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, postsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__postsClient<runtime.Types.Result.GetResult<Prisma.$postsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends postsFindManyArgs>(args?: Prisma.SelectSubset<T, postsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$postsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends postsCreateArgs>(args: Prisma.SelectSubset<T, postsCreateArgs<ExtArgs>>): Prisma.Prisma__postsClient<runtime.Types.Result.GetResult<Prisma.$postsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends postsCreateManyArgs>(args?: Prisma.SelectSubset<T, postsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends postsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, postsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$postsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends postsDeleteArgs>(args: Prisma.SelectSubset<T, postsDeleteArgs<ExtArgs>>): Prisma.Prisma__postsClient<runtime.Types.Result.GetResult<Prisma.$postsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends postsUpdateArgs>(args: Prisma.SelectSubset<T, postsUpdateArgs<ExtArgs>>): Prisma.Prisma__postsClient<runtime.Types.Result.GetResult<Prisma.$postsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends postsDeleteManyArgs>(args?: Prisma.SelectSubset<T, postsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends postsUpdateManyArgs>(args: Prisma.SelectSubset<T, postsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends postsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, postsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$postsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends postsUpsertArgs>(args: Prisma.SelectSubset<T, postsUpsertArgs<ExtArgs>>): Prisma.Prisma__postsClient<runtime.Types.Result.GetResult<Prisma.$postsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends postsCountArgs>(args?: Prisma.Subset<T, postsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PostsCountAggregateOutputType> : number>;
    aggregate<T extends PostsAggregateArgs>(args: Prisma.Subset<T, PostsAggregateArgs>): Prisma.PrismaPromise<GetPostsAggregateType<T>>;
    groupBy<T extends postsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: postsGroupByArgs['orderBy'];
    } : {
        orderBy?: postsGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, postsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPostsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: postsFieldRefs;
}
export interface Prisma__postsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    comments<T extends Prisma.posts$commentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.posts$commentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    post_likes<T extends Prisma.posts$post_likesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.posts$post_likesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$post_likesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    users<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    saved_posts<T extends Prisma.posts$saved_postsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.posts$saved_postsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$saved_postsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface postsFieldRefs {
    readonly id: Prisma.FieldRef<"posts", 'String'>;
    readonly author_id: Prisma.FieldRef<"posts", 'String'>;
    readonly content_text: Prisma.FieldRef<"posts", 'String'>;
    readonly image_url: Prisma.FieldRef<"posts", 'String'>;
    readonly created_at: Prisma.FieldRef<"posts", 'DateTime'>;
}
export type postsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.postsSelect<ExtArgs> | null;
    omit?: Prisma.postsOmit<ExtArgs> | null;
    include?: Prisma.postsInclude<ExtArgs> | null;
    where: Prisma.postsWhereUniqueInput;
};
export type postsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.postsSelect<ExtArgs> | null;
    omit?: Prisma.postsOmit<ExtArgs> | null;
    include?: Prisma.postsInclude<ExtArgs> | null;
    where: Prisma.postsWhereUniqueInput;
};
export type postsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.postsSelect<ExtArgs> | null;
    omit?: Prisma.postsOmit<ExtArgs> | null;
    include?: Prisma.postsInclude<ExtArgs> | null;
    where?: Prisma.postsWhereInput;
    orderBy?: Prisma.postsOrderByWithRelationInput | Prisma.postsOrderByWithRelationInput[];
    cursor?: Prisma.postsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PostsScalarFieldEnum | Prisma.PostsScalarFieldEnum[];
};
export type postsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.postsSelect<ExtArgs> | null;
    omit?: Prisma.postsOmit<ExtArgs> | null;
    include?: Prisma.postsInclude<ExtArgs> | null;
    where?: Prisma.postsWhereInput;
    orderBy?: Prisma.postsOrderByWithRelationInput | Prisma.postsOrderByWithRelationInput[];
    cursor?: Prisma.postsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PostsScalarFieldEnum | Prisma.PostsScalarFieldEnum[];
};
export type postsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.postsSelect<ExtArgs> | null;
    omit?: Prisma.postsOmit<ExtArgs> | null;
    include?: Prisma.postsInclude<ExtArgs> | null;
    where?: Prisma.postsWhereInput;
    orderBy?: Prisma.postsOrderByWithRelationInput | Prisma.postsOrderByWithRelationInput[];
    cursor?: Prisma.postsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PostsScalarFieldEnum | Prisma.PostsScalarFieldEnum[];
};
export type postsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.postsSelect<ExtArgs> | null;
    omit?: Prisma.postsOmit<ExtArgs> | null;
    include?: Prisma.postsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.postsCreateInput, Prisma.postsUncheckedCreateInput>;
};
export type postsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.postsCreateManyInput | Prisma.postsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type postsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.postsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.postsOmit<ExtArgs> | null;
    data: Prisma.postsCreateManyInput | Prisma.postsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.postsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type postsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.postsSelect<ExtArgs> | null;
    omit?: Prisma.postsOmit<ExtArgs> | null;
    include?: Prisma.postsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.postsUpdateInput, Prisma.postsUncheckedUpdateInput>;
    where: Prisma.postsWhereUniqueInput;
};
export type postsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.postsUpdateManyMutationInput, Prisma.postsUncheckedUpdateManyInput>;
    where?: Prisma.postsWhereInput;
    limit?: number;
};
export type postsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.postsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.postsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.postsUpdateManyMutationInput, Prisma.postsUncheckedUpdateManyInput>;
    where?: Prisma.postsWhereInput;
    limit?: number;
    include?: Prisma.postsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type postsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.postsSelect<ExtArgs> | null;
    omit?: Prisma.postsOmit<ExtArgs> | null;
    include?: Prisma.postsInclude<ExtArgs> | null;
    where: Prisma.postsWhereUniqueInput;
    create: Prisma.XOR<Prisma.postsCreateInput, Prisma.postsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.postsUpdateInput, Prisma.postsUncheckedUpdateInput>;
};
export type postsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.postsSelect<ExtArgs> | null;
    omit?: Prisma.postsOmit<ExtArgs> | null;
    include?: Prisma.postsInclude<ExtArgs> | null;
    where: Prisma.postsWhereUniqueInput;
};
export type postsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.postsWhereInput;
    limit?: number;
};
export type posts$commentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelect<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    include?: Prisma.commentsInclude<ExtArgs> | null;
    where?: Prisma.commentsWhereInput;
    orderBy?: Prisma.commentsOrderByWithRelationInput | Prisma.commentsOrderByWithRelationInput[];
    cursor?: Prisma.commentsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CommentsScalarFieldEnum | Prisma.CommentsScalarFieldEnum[];
};
export type posts$post_likesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.post_likesSelect<ExtArgs> | null;
    omit?: Prisma.post_likesOmit<ExtArgs> | null;
    include?: Prisma.post_likesInclude<ExtArgs> | null;
    where?: Prisma.post_likesWhereInput;
    orderBy?: Prisma.post_likesOrderByWithRelationInput | Prisma.post_likesOrderByWithRelationInput[];
    cursor?: Prisma.post_likesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Post_likesScalarFieldEnum | Prisma.Post_likesScalarFieldEnum[];
};
export type posts$saved_postsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.saved_postsSelect<ExtArgs> | null;
    omit?: Prisma.saved_postsOmit<ExtArgs> | null;
    include?: Prisma.saved_postsInclude<ExtArgs> | null;
    where?: Prisma.saved_postsWhereInput;
    orderBy?: Prisma.saved_postsOrderByWithRelationInput | Prisma.saved_postsOrderByWithRelationInput[];
    cursor?: Prisma.saved_postsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Saved_postsScalarFieldEnum | Prisma.Saved_postsScalarFieldEnum[];
};
export type postsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.postsSelect<ExtArgs> | null;
    omit?: Prisma.postsOmit<ExtArgs> | null;
    include?: Prisma.postsInclude<ExtArgs> | null;
};
