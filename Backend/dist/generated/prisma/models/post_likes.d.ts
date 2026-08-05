import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type post_likesModel = runtime.Types.Result.DefaultSelection<Prisma.$post_likesPayload>;
export type AggregatePost_likes = {
    _count: Post_likesCountAggregateOutputType | null;
    _min: Post_likesMinAggregateOutputType | null;
    _max: Post_likesMaxAggregateOutputType | null;
};
export type Post_likesMinAggregateOutputType = {
    user_id: string | null;
    post_id: string | null;
    created_at: Date | null;
};
export type Post_likesMaxAggregateOutputType = {
    user_id: string | null;
    post_id: string | null;
    created_at: Date | null;
};
export type Post_likesCountAggregateOutputType = {
    user_id: number;
    post_id: number;
    created_at: number;
    _all: number;
};
export type Post_likesMinAggregateInputType = {
    user_id?: true;
    post_id?: true;
    created_at?: true;
};
export type Post_likesMaxAggregateInputType = {
    user_id?: true;
    post_id?: true;
    created_at?: true;
};
export type Post_likesCountAggregateInputType = {
    user_id?: true;
    post_id?: true;
    created_at?: true;
    _all?: true;
};
export type Post_likesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.post_likesWhereInput;
    orderBy?: Prisma.post_likesOrderByWithRelationInput | Prisma.post_likesOrderByWithRelationInput[];
    cursor?: Prisma.post_likesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | Post_likesCountAggregateInputType;
    _min?: Post_likesMinAggregateInputType;
    _max?: Post_likesMaxAggregateInputType;
};
export type GetPost_likesAggregateType<T extends Post_likesAggregateArgs> = {
    [P in keyof T & keyof AggregatePost_likes]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePost_likes[P]> : Prisma.GetScalarType<T[P], AggregatePost_likes[P]>;
};
export type post_likesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.post_likesWhereInput;
    orderBy?: Prisma.post_likesOrderByWithAggregationInput | Prisma.post_likesOrderByWithAggregationInput[];
    by: Prisma.Post_likesScalarFieldEnum[] | Prisma.Post_likesScalarFieldEnum;
    having?: Prisma.post_likesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Post_likesCountAggregateInputType | true;
    _min?: Post_likesMinAggregateInputType;
    _max?: Post_likesMaxAggregateInputType;
};
export type Post_likesGroupByOutputType = {
    user_id: string;
    post_id: string;
    created_at: Date;
    _count: Post_likesCountAggregateOutputType | null;
    _min: Post_likesMinAggregateOutputType | null;
    _max: Post_likesMaxAggregateOutputType | null;
};
export type GetPost_likesGroupByPayload<T extends post_likesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Post_likesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Post_likesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Post_likesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Post_likesGroupByOutputType[P]>;
}>>;
export type post_likesWhereInput = {
    AND?: Prisma.post_likesWhereInput | Prisma.post_likesWhereInput[];
    OR?: Prisma.post_likesWhereInput[];
    NOT?: Prisma.post_likesWhereInput | Prisma.post_likesWhereInput[];
    user_id?: Prisma.UuidFilter<"post_likes"> | string;
    post_id?: Prisma.UuidFilter<"post_likes"> | string;
    created_at?: Prisma.DateTimeFilter<"post_likes"> | Date | string;
    posts?: Prisma.XOR<Prisma.PostsScalarRelationFilter, Prisma.postsWhereInput>;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
};
export type post_likesOrderByWithRelationInput = {
    user_id?: Prisma.SortOrder;
    post_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    posts?: Prisma.postsOrderByWithRelationInput;
    users?: Prisma.usersOrderByWithRelationInput;
};
export type post_likesWhereUniqueInput = Prisma.AtLeast<{
    user_id_post_id?: Prisma.post_likesUser_idPost_idCompoundUniqueInput;
    AND?: Prisma.post_likesWhereInput | Prisma.post_likesWhereInput[];
    OR?: Prisma.post_likesWhereInput[];
    NOT?: Prisma.post_likesWhereInput | Prisma.post_likesWhereInput[];
    user_id?: Prisma.UuidFilter<"post_likes"> | string;
    post_id?: Prisma.UuidFilter<"post_likes"> | string;
    created_at?: Prisma.DateTimeFilter<"post_likes"> | Date | string;
    posts?: Prisma.XOR<Prisma.PostsScalarRelationFilter, Prisma.postsWhereInput>;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
}, "user_id_post_id">;
export type post_likesOrderByWithAggregationInput = {
    user_id?: Prisma.SortOrder;
    post_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    _count?: Prisma.post_likesCountOrderByAggregateInput;
    _max?: Prisma.post_likesMaxOrderByAggregateInput;
    _min?: Prisma.post_likesMinOrderByAggregateInput;
};
export type post_likesScalarWhereWithAggregatesInput = {
    AND?: Prisma.post_likesScalarWhereWithAggregatesInput | Prisma.post_likesScalarWhereWithAggregatesInput[];
    OR?: Prisma.post_likesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.post_likesScalarWhereWithAggregatesInput | Prisma.post_likesScalarWhereWithAggregatesInput[];
    user_id?: Prisma.UuidWithAggregatesFilter<"post_likes"> | string;
    post_id?: Prisma.UuidWithAggregatesFilter<"post_likes"> | string;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"post_likes"> | Date | string;
};
export type post_likesCreateInput = {
    created_at?: Date | string;
    posts: Prisma.postsCreateNestedOneWithoutPost_likesInput;
    users: Prisma.usersCreateNestedOneWithoutPost_likesInput;
};
export type post_likesUncheckedCreateInput = {
    user_id: string;
    post_id: string;
    created_at?: Date | string;
};
export type post_likesUpdateInput = {
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    posts?: Prisma.postsUpdateOneRequiredWithoutPost_likesNestedInput;
    users?: Prisma.usersUpdateOneRequiredWithoutPost_likesNestedInput;
};
export type post_likesUncheckedUpdateInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    post_id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type post_likesCreateManyInput = {
    user_id: string;
    post_id: string;
    created_at?: Date | string;
};
export type post_likesUpdateManyMutationInput = {
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type post_likesUncheckedUpdateManyInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    post_id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type post_likesUser_idPost_idCompoundUniqueInput = {
    user_id: string;
    post_id: string;
};
export type post_likesCountOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    post_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type post_likesMaxOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    post_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type post_likesMinOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    post_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type Post_likesListRelationFilter = {
    every?: Prisma.post_likesWhereInput;
    some?: Prisma.post_likesWhereInput;
    none?: Prisma.post_likesWhereInput;
};
export type post_likesOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type post_likesCreateNestedManyWithoutPostsInput = {
    create?: Prisma.XOR<Prisma.post_likesCreateWithoutPostsInput, Prisma.post_likesUncheckedCreateWithoutPostsInput> | Prisma.post_likesCreateWithoutPostsInput[] | Prisma.post_likesUncheckedCreateWithoutPostsInput[];
    connectOrCreate?: Prisma.post_likesCreateOrConnectWithoutPostsInput | Prisma.post_likesCreateOrConnectWithoutPostsInput[];
    createMany?: Prisma.post_likesCreateManyPostsInputEnvelope;
    connect?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
};
export type post_likesUncheckedCreateNestedManyWithoutPostsInput = {
    create?: Prisma.XOR<Prisma.post_likesCreateWithoutPostsInput, Prisma.post_likesUncheckedCreateWithoutPostsInput> | Prisma.post_likesCreateWithoutPostsInput[] | Prisma.post_likesUncheckedCreateWithoutPostsInput[];
    connectOrCreate?: Prisma.post_likesCreateOrConnectWithoutPostsInput | Prisma.post_likesCreateOrConnectWithoutPostsInput[];
    createMany?: Prisma.post_likesCreateManyPostsInputEnvelope;
    connect?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
};
export type post_likesUpdateManyWithoutPostsNestedInput = {
    create?: Prisma.XOR<Prisma.post_likesCreateWithoutPostsInput, Prisma.post_likesUncheckedCreateWithoutPostsInput> | Prisma.post_likesCreateWithoutPostsInput[] | Prisma.post_likesUncheckedCreateWithoutPostsInput[];
    connectOrCreate?: Prisma.post_likesCreateOrConnectWithoutPostsInput | Prisma.post_likesCreateOrConnectWithoutPostsInput[];
    upsert?: Prisma.post_likesUpsertWithWhereUniqueWithoutPostsInput | Prisma.post_likesUpsertWithWhereUniqueWithoutPostsInput[];
    createMany?: Prisma.post_likesCreateManyPostsInputEnvelope;
    set?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
    disconnect?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
    delete?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
    connect?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
    update?: Prisma.post_likesUpdateWithWhereUniqueWithoutPostsInput | Prisma.post_likesUpdateWithWhereUniqueWithoutPostsInput[];
    updateMany?: Prisma.post_likesUpdateManyWithWhereWithoutPostsInput | Prisma.post_likesUpdateManyWithWhereWithoutPostsInput[];
    deleteMany?: Prisma.post_likesScalarWhereInput | Prisma.post_likesScalarWhereInput[];
};
export type post_likesUncheckedUpdateManyWithoutPostsNestedInput = {
    create?: Prisma.XOR<Prisma.post_likesCreateWithoutPostsInput, Prisma.post_likesUncheckedCreateWithoutPostsInput> | Prisma.post_likesCreateWithoutPostsInput[] | Prisma.post_likesUncheckedCreateWithoutPostsInput[];
    connectOrCreate?: Prisma.post_likesCreateOrConnectWithoutPostsInput | Prisma.post_likesCreateOrConnectWithoutPostsInput[];
    upsert?: Prisma.post_likesUpsertWithWhereUniqueWithoutPostsInput | Prisma.post_likesUpsertWithWhereUniqueWithoutPostsInput[];
    createMany?: Prisma.post_likesCreateManyPostsInputEnvelope;
    set?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
    disconnect?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
    delete?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
    connect?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
    update?: Prisma.post_likesUpdateWithWhereUniqueWithoutPostsInput | Prisma.post_likesUpdateWithWhereUniqueWithoutPostsInput[];
    updateMany?: Prisma.post_likesUpdateManyWithWhereWithoutPostsInput | Prisma.post_likesUpdateManyWithWhereWithoutPostsInput[];
    deleteMany?: Prisma.post_likesScalarWhereInput | Prisma.post_likesScalarWhereInput[];
};
export type post_likesCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.post_likesCreateWithoutUsersInput, Prisma.post_likesUncheckedCreateWithoutUsersInput> | Prisma.post_likesCreateWithoutUsersInput[] | Prisma.post_likesUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.post_likesCreateOrConnectWithoutUsersInput | Prisma.post_likesCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.post_likesCreateManyUsersInputEnvelope;
    connect?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
};
export type post_likesUncheckedCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.post_likesCreateWithoutUsersInput, Prisma.post_likesUncheckedCreateWithoutUsersInput> | Prisma.post_likesCreateWithoutUsersInput[] | Prisma.post_likesUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.post_likesCreateOrConnectWithoutUsersInput | Prisma.post_likesCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.post_likesCreateManyUsersInputEnvelope;
    connect?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
};
export type post_likesUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.post_likesCreateWithoutUsersInput, Prisma.post_likesUncheckedCreateWithoutUsersInput> | Prisma.post_likesCreateWithoutUsersInput[] | Prisma.post_likesUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.post_likesCreateOrConnectWithoutUsersInput | Prisma.post_likesCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.post_likesUpsertWithWhereUniqueWithoutUsersInput | Prisma.post_likesUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.post_likesCreateManyUsersInputEnvelope;
    set?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
    disconnect?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
    delete?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
    connect?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
    update?: Prisma.post_likesUpdateWithWhereUniqueWithoutUsersInput | Prisma.post_likesUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.post_likesUpdateManyWithWhereWithoutUsersInput | Prisma.post_likesUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.post_likesScalarWhereInput | Prisma.post_likesScalarWhereInput[];
};
export type post_likesUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.post_likesCreateWithoutUsersInput, Prisma.post_likesUncheckedCreateWithoutUsersInput> | Prisma.post_likesCreateWithoutUsersInput[] | Prisma.post_likesUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.post_likesCreateOrConnectWithoutUsersInput | Prisma.post_likesCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.post_likesUpsertWithWhereUniqueWithoutUsersInput | Prisma.post_likesUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.post_likesCreateManyUsersInputEnvelope;
    set?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
    disconnect?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
    delete?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
    connect?: Prisma.post_likesWhereUniqueInput | Prisma.post_likesWhereUniqueInput[];
    update?: Prisma.post_likesUpdateWithWhereUniqueWithoutUsersInput | Prisma.post_likesUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.post_likesUpdateManyWithWhereWithoutUsersInput | Prisma.post_likesUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.post_likesScalarWhereInput | Prisma.post_likesScalarWhereInput[];
};
export type post_likesCreateWithoutPostsInput = {
    created_at?: Date | string;
    users: Prisma.usersCreateNestedOneWithoutPost_likesInput;
};
export type post_likesUncheckedCreateWithoutPostsInput = {
    user_id: string;
    created_at?: Date | string;
};
export type post_likesCreateOrConnectWithoutPostsInput = {
    where: Prisma.post_likesWhereUniqueInput;
    create: Prisma.XOR<Prisma.post_likesCreateWithoutPostsInput, Prisma.post_likesUncheckedCreateWithoutPostsInput>;
};
export type post_likesCreateManyPostsInputEnvelope = {
    data: Prisma.post_likesCreateManyPostsInput | Prisma.post_likesCreateManyPostsInput[];
    skipDuplicates?: boolean;
};
export type post_likesUpsertWithWhereUniqueWithoutPostsInput = {
    where: Prisma.post_likesWhereUniqueInput;
    update: Prisma.XOR<Prisma.post_likesUpdateWithoutPostsInput, Prisma.post_likesUncheckedUpdateWithoutPostsInput>;
    create: Prisma.XOR<Prisma.post_likesCreateWithoutPostsInput, Prisma.post_likesUncheckedCreateWithoutPostsInput>;
};
export type post_likesUpdateWithWhereUniqueWithoutPostsInput = {
    where: Prisma.post_likesWhereUniqueInput;
    data: Prisma.XOR<Prisma.post_likesUpdateWithoutPostsInput, Prisma.post_likesUncheckedUpdateWithoutPostsInput>;
};
export type post_likesUpdateManyWithWhereWithoutPostsInput = {
    where: Prisma.post_likesScalarWhereInput;
    data: Prisma.XOR<Prisma.post_likesUpdateManyMutationInput, Prisma.post_likesUncheckedUpdateManyWithoutPostsInput>;
};
export type post_likesScalarWhereInput = {
    AND?: Prisma.post_likesScalarWhereInput | Prisma.post_likesScalarWhereInput[];
    OR?: Prisma.post_likesScalarWhereInput[];
    NOT?: Prisma.post_likesScalarWhereInput | Prisma.post_likesScalarWhereInput[];
    user_id?: Prisma.UuidFilter<"post_likes"> | string;
    post_id?: Prisma.UuidFilter<"post_likes"> | string;
    created_at?: Prisma.DateTimeFilter<"post_likes"> | Date | string;
};
export type post_likesCreateWithoutUsersInput = {
    created_at?: Date | string;
    posts: Prisma.postsCreateNestedOneWithoutPost_likesInput;
};
export type post_likesUncheckedCreateWithoutUsersInput = {
    post_id: string;
    created_at?: Date | string;
};
export type post_likesCreateOrConnectWithoutUsersInput = {
    where: Prisma.post_likesWhereUniqueInput;
    create: Prisma.XOR<Prisma.post_likesCreateWithoutUsersInput, Prisma.post_likesUncheckedCreateWithoutUsersInput>;
};
export type post_likesCreateManyUsersInputEnvelope = {
    data: Prisma.post_likesCreateManyUsersInput | Prisma.post_likesCreateManyUsersInput[];
    skipDuplicates?: boolean;
};
export type post_likesUpsertWithWhereUniqueWithoutUsersInput = {
    where: Prisma.post_likesWhereUniqueInput;
    update: Prisma.XOR<Prisma.post_likesUpdateWithoutUsersInput, Prisma.post_likesUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.post_likesCreateWithoutUsersInput, Prisma.post_likesUncheckedCreateWithoutUsersInput>;
};
export type post_likesUpdateWithWhereUniqueWithoutUsersInput = {
    where: Prisma.post_likesWhereUniqueInput;
    data: Prisma.XOR<Prisma.post_likesUpdateWithoutUsersInput, Prisma.post_likesUncheckedUpdateWithoutUsersInput>;
};
export type post_likesUpdateManyWithWhereWithoutUsersInput = {
    where: Prisma.post_likesScalarWhereInput;
    data: Prisma.XOR<Prisma.post_likesUpdateManyMutationInput, Prisma.post_likesUncheckedUpdateManyWithoutUsersInput>;
};
export type post_likesCreateManyPostsInput = {
    user_id: string;
    created_at?: Date | string;
};
export type post_likesUpdateWithoutPostsInput = {
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.usersUpdateOneRequiredWithoutPost_likesNestedInput;
};
export type post_likesUncheckedUpdateWithoutPostsInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type post_likesUncheckedUpdateManyWithoutPostsInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type post_likesCreateManyUsersInput = {
    post_id: string;
    created_at?: Date | string;
};
export type post_likesUpdateWithoutUsersInput = {
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    posts?: Prisma.postsUpdateOneRequiredWithoutPost_likesNestedInput;
};
export type post_likesUncheckedUpdateWithoutUsersInput = {
    post_id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type post_likesUncheckedUpdateManyWithoutUsersInput = {
    post_id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type post_likesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    post_id?: boolean;
    created_at?: boolean;
    posts?: boolean | Prisma.postsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["post_likes"]>;
export type post_likesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    post_id?: boolean;
    created_at?: boolean;
    posts?: boolean | Prisma.postsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["post_likes"]>;
export type post_likesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    post_id?: boolean;
    created_at?: boolean;
    posts?: boolean | Prisma.postsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["post_likes"]>;
export type post_likesSelectScalar = {
    user_id?: boolean;
    post_id?: boolean;
    created_at?: boolean;
};
export type post_likesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"user_id" | "post_id" | "created_at", ExtArgs["result"]["post_likes"]>;
export type post_likesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    posts?: boolean | Prisma.postsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type post_likesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    posts?: boolean | Prisma.postsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type post_likesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    posts?: boolean | Prisma.postsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type $post_likesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "post_likes";
    objects: {
        posts: Prisma.$postsPayload<ExtArgs>;
        users: Prisma.$usersPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        user_id: string;
        post_id: string;
        created_at: Date;
    }, ExtArgs["result"]["post_likes"]>;
    composites: {};
};
export type post_likesGetPayload<S extends boolean | null | undefined | post_likesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$post_likesPayload, S>;
export type post_likesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<post_likesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Post_likesCountAggregateInputType | true;
};
export interface post_likesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['post_likes'];
        meta: {
            name: 'post_likes';
        };
    };
    findUnique<T extends post_likesFindUniqueArgs>(args: Prisma.SelectSubset<T, post_likesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__post_likesClient<runtime.Types.Result.GetResult<Prisma.$post_likesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends post_likesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, post_likesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__post_likesClient<runtime.Types.Result.GetResult<Prisma.$post_likesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends post_likesFindFirstArgs>(args?: Prisma.SelectSubset<T, post_likesFindFirstArgs<ExtArgs>>): Prisma.Prisma__post_likesClient<runtime.Types.Result.GetResult<Prisma.$post_likesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends post_likesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, post_likesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__post_likesClient<runtime.Types.Result.GetResult<Prisma.$post_likesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends post_likesFindManyArgs>(args?: Prisma.SelectSubset<T, post_likesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$post_likesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends post_likesCreateArgs>(args: Prisma.SelectSubset<T, post_likesCreateArgs<ExtArgs>>): Prisma.Prisma__post_likesClient<runtime.Types.Result.GetResult<Prisma.$post_likesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends post_likesCreateManyArgs>(args?: Prisma.SelectSubset<T, post_likesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends post_likesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, post_likesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$post_likesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends post_likesDeleteArgs>(args: Prisma.SelectSubset<T, post_likesDeleteArgs<ExtArgs>>): Prisma.Prisma__post_likesClient<runtime.Types.Result.GetResult<Prisma.$post_likesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends post_likesUpdateArgs>(args: Prisma.SelectSubset<T, post_likesUpdateArgs<ExtArgs>>): Prisma.Prisma__post_likesClient<runtime.Types.Result.GetResult<Prisma.$post_likesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends post_likesDeleteManyArgs>(args?: Prisma.SelectSubset<T, post_likesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends post_likesUpdateManyArgs>(args: Prisma.SelectSubset<T, post_likesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends post_likesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, post_likesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$post_likesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends post_likesUpsertArgs>(args: Prisma.SelectSubset<T, post_likesUpsertArgs<ExtArgs>>): Prisma.Prisma__post_likesClient<runtime.Types.Result.GetResult<Prisma.$post_likesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends post_likesCountArgs>(args?: Prisma.Subset<T, post_likesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Post_likesCountAggregateOutputType> : number>;
    aggregate<T extends Post_likesAggregateArgs>(args: Prisma.Subset<T, Post_likesAggregateArgs>): Prisma.PrismaPromise<GetPost_likesAggregateType<T>>;
    groupBy<T extends post_likesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: post_likesGroupByArgs['orderBy'];
    } : {
        orderBy?: post_likesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, post_likesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPost_likesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: post_likesFieldRefs;
}
export interface Prisma__post_likesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    posts<T extends Prisma.postsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.postsDefaultArgs<ExtArgs>>): Prisma.Prisma__postsClient<runtime.Types.Result.GetResult<Prisma.$postsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    users<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface post_likesFieldRefs {
    readonly user_id: Prisma.FieldRef<"post_likes", 'String'>;
    readonly post_id: Prisma.FieldRef<"post_likes", 'String'>;
    readonly created_at: Prisma.FieldRef<"post_likes", 'DateTime'>;
}
export type post_likesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.post_likesSelect<ExtArgs> | null;
    omit?: Prisma.post_likesOmit<ExtArgs> | null;
    include?: Prisma.post_likesInclude<ExtArgs> | null;
    where: Prisma.post_likesWhereUniqueInput;
};
export type post_likesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.post_likesSelect<ExtArgs> | null;
    omit?: Prisma.post_likesOmit<ExtArgs> | null;
    include?: Prisma.post_likesInclude<ExtArgs> | null;
    where: Prisma.post_likesWhereUniqueInput;
};
export type post_likesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type post_likesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type post_likesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type post_likesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.post_likesSelect<ExtArgs> | null;
    omit?: Prisma.post_likesOmit<ExtArgs> | null;
    include?: Prisma.post_likesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.post_likesCreateInput, Prisma.post_likesUncheckedCreateInput>;
};
export type post_likesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.post_likesCreateManyInput | Prisma.post_likesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type post_likesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.post_likesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.post_likesOmit<ExtArgs> | null;
    data: Prisma.post_likesCreateManyInput | Prisma.post_likesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.post_likesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type post_likesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.post_likesSelect<ExtArgs> | null;
    omit?: Prisma.post_likesOmit<ExtArgs> | null;
    include?: Prisma.post_likesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.post_likesUpdateInput, Prisma.post_likesUncheckedUpdateInput>;
    where: Prisma.post_likesWhereUniqueInput;
};
export type post_likesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.post_likesUpdateManyMutationInput, Prisma.post_likesUncheckedUpdateManyInput>;
    where?: Prisma.post_likesWhereInput;
    limit?: number;
};
export type post_likesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.post_likesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.post_likesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.post_likesUpdateManyMutationInput, Prisma.post_likesUncheckedUpdateManyInput>;
    where?: Prisma.post_likesWhereInput;
    limit?: number;
    include?: Prisma.post_likesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type post_likesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.post_likesSelect<ExtArgs> | null;
    omit?: Prisma.post_likesOmit<ExtArgs> | null;
    include?: Prisma.post_likesInclude<ExtArgs> | null;
    where: Prisma.post_likesWhereUniqueInput;
    create: Prisma.XOR<Prisma.post_likesCreateInput, Prisma.post_likesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.post_likesUpdateInput, Prisma.post_likesUncheckedUpdateInput>;
};
export type post_likesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.post_likesSelect<ExtArgs> | null;
    omit?: Prisma.post_likesOmit<ExtArgs> | null;
    include?: Prisma.post_likesInclude<ExtArgs> | null;
    where: Prisma.post_likesWhereUniqueInput;
};
export type post_likesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.post_likesWhereInput;
    limit?: number;
};
export type post_likesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.post_likesSelect<ExtArgs> | null;
    omit?: Prisma.post_likesOmit<ExtArgs> | null;
    include?: Prisma.post_likesInclude<ExtArgs> | null;
};
