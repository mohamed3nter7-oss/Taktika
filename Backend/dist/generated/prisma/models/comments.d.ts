import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type commentsModel = runtime.Types.Result.DefaultSelection<Prisma.$commentsPayload>;
export type AggregateComments = {
    _count: CommentsCountAggregateOutputType | null;
    _min: CommentsMinAggregateOutputType | null;
    _max: CommentsMaxAggregateOutputType | null;
};
export type CommentsMinAggregateOutputType = {
    id: string | null;
    post_id: string | null;
    author_id: string | null;
    content: string | null;
    created_at: Date | null;
};
export type CommentsMaxAggregateOutputType = {
    id: string | null;
    post_id: string | null;
    author_id: string | null;
    content: string | null;
    created_at: Date | null;
};
export type CommentsCountAggregateOutputType = {
    id: number;
    post_id: number;
    author_id: number;
    content: number;
    created_at: number;
    _all: number;
};
export type CommentsMinAggregateInputType = {
    id?: true;
    post_id?: true;
    author_id?: true;
    content?: true;
    created_at?: true;
};
export type CommentsMaxAggregateInputType = {
    id?: true;
    post_id?: true;
    author_id?: true;
    content?: true;
    created_at?: true;
};
export type CommentsCountAggregateInputType = {
    id?: true;
    post_id?: true;
    author_id?: true;
    content?: true;
    created_at?: true;
    _all?: true;
};
export type CommentsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.commentsWhereInput;
    orderBy?: Prisma.commentsOrderByWithRelationInput | Prisma.commentsOrderByWithRelationInput[];
    cursor?: Prisma.commentsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CommentsCountAggregateInputType;
    _min?: CommentsMinAggregateInputType;
    _max?: CommentsMaxAggregateInputType;
};
export type GetCommentsAggregateType<T extends CommentsAggregateArgs> = {
    [P in keyof T & keyof AggregateComments]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateComments[P]> : Prisma.GetScalarType<T[P], AggregateComments[P]>;
};
export type commentsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.commentsWhereInput;
    orderBy?: Prisma.commentsOrderByWithAggregationInput | Prisma.commentsOrderByWithAggregationInput[];
    by: Prisma.CommentsScalarFieldEnum[] | Prisma.CommentsScalarFieldEnum;
    having?: Prisma.commentsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CommentsCountAggregateInputType | true;
    _min?: CommentsMinAggregateInputType;
    _max?: CommentsMaxAggregateInputType;
};
export type CommentsGroupByOutputType = {
    id: string;
    post_id: string;
    author_id: string;
    content: string;
    created_at: Date;
    _count: CommentsCountAggregateOutputType | null;
    _min: CommentsMinAggregateOutputType | null;
    _max: CommentsMaxAggregateOutputType | null;
};
export type GetCommentsGroupByPayload<T extends commentsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CommentsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CommentsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CommentsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CommentsGroupByOutputType[P]>;
}>>;
export type commentsWhereInput = {
    AND?: Prisma.commentsWhereInput | Prisma.commentsWhereInput[];
    OR?: Prisma.commentsWhereInput[];
    NOT?: Prisma.commentsWhereInput | Prisma.commentsWhereInput[];
    id?: Prisma.UuidFilter<"comments"> | string;
    post_id?: Prisma.UuidFilter<"comments"> | string;
    author_id?: Prisma.UuidFilter<"comments"> | string;
    content?: Prisma.StringFilter<"comments"> | string;
    created_at?: Prisma.DateTimeFilter<"comments"> | Date | string;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    posts?: Prisma.XOR<Prisma.PostsScalarRelationFilter, Prisma.postsWhereInput>;
};
export type commentsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    post_id?: Prisma.SortOrder;
    author_id?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    users?: Prisma.usersOrderByWithRelationInput;
    posts?: Prisma.postsOrderByWithRelationInput;
};
export type commentsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.commentsWhereInput | Prisma.commentsWhereInput[];
    OR?: Prisma.commentsWhereInput[];
    NOT?: Prisma.commentsWhereInput | Prisma.commentsWhereInput[];
    post_id?: Prisma.UuidFilter<"comments"> | string;
    author_id?: Prisma.UuidFilter<"comments"> | string;
    content?: Prisma.StringFilter<"comments"> | string;
    created_at?: Prisma.DateTimeFilter<"comments"> | Date | string;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    posts?: Prisma.XOR<Prisma.PostsScalarRelationFilter, Prisma.postsWhereInput>;
}, "id">;
export type commentsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    post_id?: Prisma.SortOrder;
    author_id?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    _count?: Prisma.commentsCountOrderByAggregateInput;
    _max?: Prisma.commentsMaxOrderByAggregateInput;
    _min?: Prisma.commentsMinOrderByAggregateInput;
};
export type commentsScalarWhereWithAggregatesInput = {
    AND?: Prisma.commentsScalarWhereWithAggregatesInput | Prisma.commentsScalarWhereWithAggregatesInput[];
    OR?: Prisma.commentsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.commentsScalarWhereWithAggregatesInput | Prisma.commentsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"comments"> | string;
    post_id?: Prisma.UuidWithAggregatesFilter<"comments"> | string;
    author_id?: Prisma.UuidWithAggregatesFilter<"comments"> | string;
    content?: Prisma.StringWithAggregatesFilter<"comments"> | string;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"comments"> | Date | string;
};
export type commentsCreateInput = {
    id?: string;
    content: string;
    created_at?: Date | string;
    users: Prisma.usersCreateNestedOneWithoutCommentsInput;
    posts: Prisma.postsCreateNestedOneWithoutCommentsInput;
};
export type commentsUncheckedCreateInput = {
    id?: string;
    post_id: string;
    author_id: string;
    content: string;
    created_at?: Date | string;
};
export type commentsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.usersUpdateOneRequiredWithoutCommentsNestedInput;
    posts?: Prisma.postsUpdateOneRequiredWithoutCommentsNestedInput;
};
export type commentsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    post_id?: Prisma.StringFieldUpdateOperationsInput | string;
    author_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type commentsCreateManyInput = {
    id?: string;
    post_id: string;
    author_id: string;
    content: string;
    created_at?: Date | string;
};
export type commentsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type commentsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    post_id?: Prisma.StringFieldUpdateOperationsInput | string;
    author_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type commentsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    post_id?: Prisma.SortOrder;
    author_id?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type commentsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    post_id?: Prisma.SortOrder;
    author_id?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type commentsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    post_id?: Prisma.SortOrder;
    author_id?: Prisma.SortOrder;
    content?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type CommentsListRelationFilter = {
    every?: Prisma.commentsWhereInput;
    some?: Prisma.commentsWhereInput;
    none?: Prisma.commentsWhereInput;
};
export type commentsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type commentsCreateNestedManyWithoutPostsInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutPostsInput, Prisma.commentsUncheckedCreateWithoutPostsInput> | Prisma.commentsCreateWithoutPostsInput[] | Prisma.commentsUncheckedCreateWithoutPostsInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutPostsInput | Prisma.commentsCreateOrConnectWithoutPostsInput[];
    createMany?: Prisma.commentsCreateManyPostsInputEnvelope;
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
};
export type commentsUncheckedCreateNestedManyWithoutPostsInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutPostsInput, Prisma.commentsUncheckedCreateWithoutPostsInput> | Prisma.commentsCreateWithoutPostsInput[] | Prisma.commentsUncheckedCreateWithoutPostsInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutPostsInput | Prisma.commentsCreateOrConnectWithoutPostsInput[];
    createMany?: Prisma.commentsCreateManyPostsInputEnvelope;
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
};
export type commentsUpdateManyWithoutPostsNestedInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutPostsInput, Prisma.commentsUncheckedCreateWithoutPostsInput> | Prisma.commentsCreateWithoutPostsInput[] | Prisma.commentsUncheckedCreateWithoutPostsInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutPostsInput | Prisma.commentsCreateOrConnectWithoutPostsInput[];
    upsert?: Prisma.commentsUpsertWithWhereUniqueWithoutPostsInput | Prisma.commentsUpsertWithWhereUniqueWithoutPostsInput[];
    createMany?: Prisma.commentsCreateManyPostsInputEnvelope;
    set?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    disconnect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    delete?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    update?: Prisma.commentsUpdateWithWhereUniqueWithoutPostsInput | Prisma.commentsUpdateWithWhereUniqueWithoutPostsInput[];
    updateMany?: Prisma.commentsUpdateManyWithWhereWithoutPostsInput | Prisma.commentsUpdateManyWithWhereWithoutPostsInput[];
    deleteMany?: Prisma.commentsScalarWhereInput | Prisma.commentsScalarWhereInput[];
};
export type commentsUncheckedUpdateManyWithoutPostsNestedInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutPostsInput, Prisma.commentsUncheckedCreateWithoutPostsInput> | Prisma.commentsCreateWithoutPostsInput[] | Prisma.commentsUncheckedCreateWithoutPostsInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutPostsInput | Prisma.commentsCreateOrConnectWithoutPostsInput[];
    upsert?: Prisma.commentsUpsertWithWhereUniqueWithoutPostsInput | Prisma.commentsUpsertWithWhereUniqueWithoutPostsInput[];
    createMany?: Prisma.commentsCreateManyPostsInputEnvelope;
    set?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    disconnect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    delete?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    update?: Prisma.commentsUpdateWithWhereUniqueWithoutPostsInput | Prisma.commentsUpdateWithWhereUniqueWithoutPostsInput[];
    updateMany?: Prisma.commentsUpdateManyWithWhereWithoutPostsInput | Prisma.commentsUpdateManyWithWhereWithoutPostsInput[];
    deleteMany?: Prisma.commentsScalarWhereInput | Prisma.commentsScalarWhereInput[];
};
export type commentsCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutUsersInput, Prisma.commentsUncheckedCreateWithoutUsersInput> | Prisma.commentsCreateWithoutUsersInput[] | Prisma.commentsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutUsersInput | Prisma.commentsCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.commentsCreateManyUsersInputEnvelope;
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
};
export type commentsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutUsersInput, Prisma.commentsUncheckedCreateWithoutUsersInput> | Prisma.commentsCreateWithoutUsersInput[] | Prisma.commentsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutUsersInput | Prisma.commentsCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.commentsCreateManyUsersInputEnvelope;
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
};
export type commentsUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutUsersInput, Prisma.commentsUncheckedCreateWithoutUsersInput> | Prisma.commentsCreateWithoutUsersInput[] | Prisma.commentsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutUsersInput | Prisma.commentsCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.commentsUpsertWithWhereUniqueWithoutUsersInput | Prisma.commentsUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.commentsCreateManyUsersInputEnvelope;
    set?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    disconnect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    delete?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    update?: Prisma.commentsUpdateWithWhereUniqueWithoutUsersInput | Prisma.commentsUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.commentsUpdateManyWithWhereWithoutUsersInput | Prisma.commentsUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.commentsScalarWhereInput | Prisma.commentsScalarWhereInput[];
};
export type commentsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.commentsCreateWithoutUsersInput, Prisma.commentsUncheckedCreateWithoutUsersInput> | Prisma.commentsCreateWithoutUsersInput[] | Prisma.commentsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.commentsCreateOrConnectWithoutUsersInput | Prisma.commentsCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.commentsUpsertWithWhereUniqueWithoutUsersInput | Prisma.commentsUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.commentsCreateManyUsersInputEnvelope;
    set?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    disconnect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    delete?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    connect?: Prisma.commentsWhereUniqueInput | Prisma.commentsWhereUniqueInput[];
    update?: Prisma.commentsUpdateWithWhereUniqueWithoutUsersInput | Prisma.commentsUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.commentsUpdateManyWithWhereWithoutUsersInput | Prisma.commentsUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.commentsScalarWhereInput | Prisma.commentsScalarWhereInput[];
};
export type commentsCreateWithoutPostsInput = {
    id?: string;
    content: string;
    created_at?: Date | string;
    users: Prisma.usersCreateNestedOneWithoutCommentsInput;
};
export type commentsUncheckedCreateWithoutPostsInput = {
    id?: string;
    author_id: string;
    content: string;
    created_at?: Date | string;
};
export type commentsCreateOrConnectWithoutPostsInput = {
    where: Prisma.commentsWhereUniqueInput;
    create: Prisma.XOR<Prisma.commentsCreateWithoutPostsInput, Prisma.commentsUncheckedCreateWithoutPostsInput>;
};
export type commentsCreateManyPostsInputEnvelope = {
    data: Prisma.commentsCreateManyPostsInput | Prisma.commentsCreateManyPostsInput[];
    skipDuplicates?: boolean;
};
export type commentsUpsertWithWhereUniqueWithoutPostsInput = {
    where: Prisma.commentsWhereUniqueInput;
    update: Prisma.XOR<Prisma.commentsUpdateWithoutPostsInput, Prisma.commentsUncheckedUpdateWithoutPostsInput>;
    create: Prisma.XOR<Prisma.commentsCreateWithoutPostsInput, Prisma.commentsUncheckedCreateWithoutPostsInput>;
};
export type commentsUpdateWithWhereUniqueWithoutPostsInput = {
    where: Prisma.commentsWhereUniqueInput;
    data: Prisma.XOR<Prisma.commentsUpdateWithoutPostsInput, Prisma.commentsUncheckedUpdateWithoutPostsInput>;
};
export type commentsUpdateManyWithWhereWithoutPostsInput = {
    where: Prisma.commentsScalarWhereInput;
    data: Prisma.XOR<Prisma.commentsUpdateManyMutationInput, Prisma.commentsUncheckedUpdateManyWithoutPostsInput>;
};
export type commentsScalarWhereInput = {
    AND?: Prisma.commentsScalarWhereInput | Prisma.commentsScalarWhereInput[];
    OR?: Prisma.commentsScalarWhereInput[];
    NOT?: Prisma.commentsScalarWhereInput | Prisma.commentsScalarWhereInput[];
    id?: Prisma.UuidFilter<"comments"> | string;
    post_id?: Prisma.UuidFilter<"comments"> | string;
    author_id?: Prisma.UuidFilter<"comments"> | string;
    content?: Prisma.StringFilter<"comments"> | string;
    created_at?: Prisma.DateTimeFilter<"comments"> | Date | string;
};
export type commentsCreateWithoutUsersInput = {
    id?: string;
    content: string;
    created_at?: Date | string;
    posts: Prisma.postsCreateNestedOneWithoutCommentsInput;
};
export type commentsUncheckedCreateWithoutUsersInput = {
    id?: string;
    post_id: string;
    content: string;
    created_at?: Date | string;
};
export type commentsCreateOrConnectWithoutUsersInput = {
    where: Prisma.commentsWhereUniqueInput;
    create: Prisma.XOR<Prisma.commentsCreateWithoutUsersInput, Prisma.commentsUncheckedCreateWithoutUsersInput>;
};
export type commentsCreateManyUsersInputEnvelope = {
    data: Prisma.commentsCreateManyUsersInput | Prisma.commentsCreateManyUsersInput[];
    skipDuplicates?: boolean;
};
export type commentsUpsertWithWhereUniqueWithoutUsersInput = {
    where: Prisma.commentsWhereUniqueInput;
    update: Prisma.XOR<Prisma.commentsUpdateWithoutUsersInput, Prisma.commentsUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.commentsCreateWithoutUsersInput, Prisma.commentsUncheckedCreateWithoutUsersInput>;
};
export type commentsUpdateWithWhereUniqueWithoutUsersInput = {
    where: Prisma.commentsWhereUniqueInput;
    data: Prisma.XOR<Prisma.commentsUpdateWithoutUsersInput, Prisma.commentsUncheckedUpdateWithoutUsersInput>;
};
export type commentsUpdateManyWithWhereWithoutUsersInput = {
    where: Prisma.commentsScalarWhereInput;
    data: Prisma.XOR<Prisma.commentsUpdateManyMutationInput, Prisma.commentsUncheckedUpdateManyWithoutUsersInput>;
};
export type commentsCreateManyPostsInput = {
    id?: string;
    author_id: string;
    content: string;
    created_at?: Date | string;
};
export type commentsUpdateWithoutPostsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.usersUpdateOneRequiredWithoutCommentsNestedInput;
};
export type commentsUncheckedUpdateWithoutPostsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    author_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type commentsUncheckedUpdateManyWithoutPostsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    author_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type commentsCreateManyUsersInput = {
    id?: string;
    post_id: string;
    content: string;
    created_at?: Date | string;
};
export type commentsUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    posts?: Prisma.postsUpdateOneRequiredWithoutCommentsNestedInput;
};
export type commentsUncheckedUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    post_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type commentsUncheckedUpdateManyWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    post_id?: Prisma.StringFieldUpdateOperationsInput | string;
    content?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type commentsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    post_id?: boolean;
    author_id?: boolean;
    content?: boolean;
    created_at?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    posts?: boolean | Prisma.postsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["comments"]>;
export type commentsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    post_id?: boolean;
    author_id?: boolean;
    content?: boolean;
    created_at?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    posts?: boolean | Prisma.postsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["comments"]>;
export type commentsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    post_id?: boolean;
    author_id?: boolean;
    content?: boolean;
    created_at?: boolean;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    posts?: boolean | Prisma.postsDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["comments"]>;
export type commentsSelectScalar = {
    id?: boolean;
    post_id?: boolean;
    author_id?: boolean;
    content?: boolean;
    created_at?: boolean;
};
export type commentsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "post_id" | "author_id" | "content" | "created_at", ExtArgs["result"]["comments"]>;
export type commentsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    posts?: boolean | Prisma.postsDefaultArgs<ExtArgs>;
};
export type commentsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    posts?: boolean | Prisma.postsDefaultArgs<ExtArgs>;
};
export type commentsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    posts?: boolean | Prisma.postsDefaultArgs<ExtArgs>;
};
export type $commentsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "comments";
    objects: {
        users: Prisma.$usersPayload<ExtArgs>;
        posts: Prisma.$postsPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        post_id: string;
        author_id: string;
        content: string;
        created_at: Date;
    }, ExtArgs["result"]["comments"]>;
    composites: {};
};
export type commentsGetPayload<S extends boolean | null | undefined | commentsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$commentsPayload, S>;
export type commentsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<commentsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CommentsCountAggregateInputType | true;
};
export interface commentsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['comments'];
        meta: {
            name: 'comments';
        };
    };
    findUnique<T extends commentsFindUniqueArgs>(args: Prisma.SelectSubset<T, commentsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__commentsClient<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends commentsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, commentsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__commentsClient<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends commentsFindFirstArgs>(args?: Prisma.SelectSubset<T, commentsFindFirstArgs<ExtArgs>>): Prisma.Prisma__commentsClient<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends commentsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, commentsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__commentsClient<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends commentsFindManyArgs>(args?: Prisma.SelectSubset<T, commentsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends commentsCreateArgs>(args: Prisma.SelectSubset<T, commentsCreateArgs<ExtArgs>>): Prisma.Prisma__commentsClient<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends commentsCreateManyArgs>(args?: Prisma.SelectSubset<T, commentsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends commentsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, commentsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends commentsDeleteArgs>(args: Prisma.SelectSubset<T, commentsDeleteArgs<ExtArgs>>): Prisma.Prisma__commentsClient<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends commentsUpdateArgs>(args: Prisma.SelectSubset<T, commentsUpdateArgs<ExtArgs>>): Prisma.Prisma__commentsClient<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends commentsDeleteManyArgs>(args?: Prisma.SelectSubset<T, commentsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends commentsUpdateManyArgs>(args: Prisma.SelectSubset<T, commentsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends commentsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, commentsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends commentsUpsertArgs>(args: Prisma.SelectSubset<T, commentsUpsertArgs<ExtArgs>>): Prisma.Prisma__commentsClient<runtime.Types.Result.GetResult<Prisma.$commentsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends commentsCountArgs>(args?: Prisma.Subset<T, commentsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CommentsCountAggregateOutputType> : number>;
    aggregate<T extends CommentsAggregateArgs>(args: Prisma.Subset<T, CommentsAggregateArgs>): Prisma.PrismaPromise<GetCommentsAggregateType<T>>;
    groupBy<T extends commentsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: commentsGroupByArgs['orderBy'];
    } : {
        orderBy?: commentsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, commentsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCommentsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: commentsFieldRefs;
}
export interface Prisma__commentsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    posts<T extends Prisma.postsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.postsDefaultArgs<ExtArgs>>): Prisma.Prisma__postsClient<runtime.Types.Result.GetResult<Prisma.$postsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface commentsFieldRefs {
    readonly id: Prisma.FieldRef<"comments", 'String'>;
    readonly post_id: Prisma.FieldRef<"comments", 'String'>;
    readonly author_id: Prisma.FieldRef<"comments", 'String'>;
    readonly content: Prisma.FieldRef<"comments", 'String'>;
    readonly created_at: Prisma.FieldRef<"comments", 'DateTime'>;
}
export type commentsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelect<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    include?: Prisma.commentsInclude<ExtArgs> | null;
    where: Prisma.commentsWhereUniqueInput;
};
export type commentsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelect<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    include?: Prisma.commentsInclude<ExtArgs> | null;
    where: Prisma.commentsWhereUniqueInput;
};
export type commentsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type commentsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type commentsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type commentsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelect<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    include?: Prisma.commentsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.commentsCreateInput, Prisma.commentsUncheckedCreateInput>;
};
export type commentsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.commentsCreateManyInput | Prisma.commentsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type commentsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    data: Prisma.commentsCreateManyInput | Prisma.commentsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.commentsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type commentsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelect<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    include?: Prisma.commentsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.commentsUpdateInput, Prisma.commentsUncheckedUpdateInput>;
    where: Prisma.commentsWhereUniqueInput;
};
export type commentsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.commentsUpdateManyMutationInput, Prisma.commentsUncheckedUpdateManyInput>;
    where?: Prisma.commentsWhereInput;
    limit?: number;
};
export type commentsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.commentsUpdateManyMutationInput, Prisma.commentsUncheckedUpdateManyInput>;
    where?: Prisma.commentsWhereInput;
    limit?: number;
    include?: Prisma.commentsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type commentsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelect<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    include?: Prisma.commentsInclude<ExtArgs> | null;
    where: Prisma.commentsWhereUniqueInput;
    create: Prisma.XOR<Prisma.commentsCreateInput, Prisma.commentsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.commentsUpdateInput, Prisma.commentsUncheckedUpdateInput>;
};
export type commentsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelect<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    include?: Prisma.commentsInclude<ExtArgs> | null;
    where: Prisma.commentsWhereUniqueInput;
};
export type commentsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.commentsWhereInput;
    limit?: number;
};
export type commentsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.commentsSelect<ExtArgs> | null;
    omit?: Prisma.commentsOmit<ExtArgs> | null;
    include?: Prisma.commentsInclude<ExtArgs> | null;
};
