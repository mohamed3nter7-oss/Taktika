import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type saved_postsModel = runtime.Types.Result.DefaultSelection<Prisma.$saved_postsPayload>;
export type AggregateSaved_posts = {
    _count: Saved_postsCountAggregateOutputType | null;
    _min: Saved_postsMinAggregateOutputType | null;
    _max: Saved_postsMaxAggregateOutputType | null;
};
export type Saved_postsMinAggregateOutputType = {
    user_id: string | null;
    post_id: string | null;
    created_at: Date | null;
};
export type Saved_postsMaxAggregateOutputType = {
    user_id: string | null;
    post_id: string | null;
    created_at: Date | null;
};
export type Saved_postsCountAggregateOutputType = {
    user_id: number;
    post_id: number;
    created_at: number;
    _all: number;
};
export type Saved_postsMinAggregateInputType = {
    user_id?: true;
    post_id?: true;
    created_at?: true;
};
export type Saved_postsMaxAggregateInputType = {
    user_id?: true;
    post_id?: true;
    created_at?: true;
};
export type Saved_postsCountAggregateInputType = {
    user_id?: true;
    post_id?: true;
    created_at?: true;
    _all?: true;
};
export type Saved_postsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.saved_postsWhereInput;
    orderBy?: Prisma.saved_postsOrderByWithRelationInput | Prisma.saved_postsOrderByWithRelationInput[];
    cursor?: Prisma.saved_postsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | Saved_postsCountAggregateInputType;
    _min?: Saved_postsMinAggregateInputType;
    _max?: Saved_postsMaxAggregateInputType;
};
export type GetSaved_postsAggregateType<T extends Saved_postsAggregateArgs> = {
    [P in keyof T & keyof AggregateSaved_posts]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateSaved_posts[P]> : Prisma.GetScalarType<T[P], AggregateSaved_posts[P]>;
};
export type saved_postsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.saved_postsWhereInput;
    orderBy?: Prisma.saved_postsOrderByWithAggregationInput | Prisma.saved_postsOrderByWithAggregationInput[];
    by: Prisma.Saved_postsScalarFieldEnum[] | Prisma.Saved_postsScalarFieldEnum;
    having?: Prisma.saved_postsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Saved_postsCountAggregateInputType | true;
    _min?: Saved_postsMinAggregateInputType;
    _max?: Saved_postsMaxAggregateInputType;
};
export type Saved_postsGroupByOutputType = {
    user_id: string;
    post_id: string;
    created_at: Date;
    _count: Saved_postsCountAggregateOutputType | null;
    _min: Saved_postsMinAggregateOutputType | null;
    _max: Saved_postsMaxAggregateOutputType | null;
};
export type GetSaved_postsGroupByPayload<T extends saved_postsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Saved_postsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Saved_postsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Saved_postsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Saved_postsGroupByOutputType[P]>;
}>>;
export type saved_postsWhereInput = {
    AND?: Prisma.saved_postsWhereInput | Prisma.saved_postsWhereInput[];
    OR?: Prisma.saved_postsWhereInput[];
    NOT?: Prisma.saved_postsWhereInput | Prisma.saved_postsWhereInput[];
    user_id?: Prisma.UuidFilter<"saved_posts"> | string;
    post_id?: Prisma.UuidFilter<"saved_posts"> | string;
    created_at?: Prisma.DateTimeFilter<"saved_posts"> | Date | string;
    posts?: Prisma.XOR<Prisma.PostsScalarRelationFilter, Prisma.postsWhereInput>;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
};
export type saved_postsOrderByWithRelationInput = {
    user_id?: Prisma.SortOrder;
    post_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    posts?: Prisma.postsOrderByWithRelationInput;
    users?: Prisma.usersOrderByWithRelationInput;
};
export type saved_postsWhereUniqueInput = Prisma.AtLeast<{
    user_id_post_id?: Prisma.saved_postsUser_idPost_idCompoundUniqueInput;
    AND?: Prisma.saved_postsWhereInput | Prisma.saved_postsWhereInput[];
    OR?: Prisma.saved_postsWhereInput[];
    NOT?: Prisma.saved_postsWhereInput | Prisma.saved_postsWhereInput[];
    user_id?: Prisma.UuidFilter<"saved_posts"> | string;
    post_id?: Prisma.UuidFilter<"saved_posts"> | string;
    created_at?: Prisma.DateTimeFilter<"saved_posts"> | Date | string;
    posts?: Prisma.XOR<Prisma.PostsScalarRelationFilter, Prisma.postsWhereInput>;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
}, "user_id_post_id">;
export type saved_postsOrderByWithAggregationInput = {
    user_id?: Prisma.SortOrder;
    post_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    _count?: Prisma.saved_postsCountOrderByAggregateInput;
    _max?: Prisma.saved_postsMaxOrderByAggregateInput;
    _min?: Prisma.saved_postsMinOrderByAggregateInput;
};
export type saved_postsScalarWhereWithAggregatesInput = {
    AND?: Prisma.saved_postsScalarWhereWithAggregatesInput | Prisma.saved_postsScalarWhereWithAggregatesInput[];
    OR?: Prisma.saved_postsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.saved_postsScalarWhereWithAggregatesInput | Prisma.saved_postsScalarWhereWithAggregatesInput[];
    user_id?: Prisma.UuidWithAggregatesFilter<"saved_posts"> | string;
    post_id?: Prisma.UuidWithAggregatesFilter<"saved_posts"> | string;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"saved_posts"> | Date | string;
};
export type saved_postsCreateInput = {
    created_at?: Date | string;
    posts: Prisma.postsCreateNestedOneWithoutSaved_postsInput;
    users: Prisma.usersCreateNestedOneWithoutSaved_postsInput;
};
export type saved_postsUncheckedCreateInput = {
    user_id: string;
    post_id: string;
    created_at?: Date | string;
};
export type saved_postsUpdateInput = {
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    posts?: Prisma.postsUpdateOneRequiredWithoutSaved_postsNestedInput;
    users?: Prisma.usersUpdateOneRequiredWithoutSaved_postsNestedInput;
};
export type saved_postsUncheckedUpdateInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    post_id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type saved_postsCreateManyInput = {
    user_id: string;
    post_id: string;
    created_at?: Date | string;
};
export type saved_postsUpdateManyMutationInput = {
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type saved_postsUncheckedUpdateManyInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    post_id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type Saved_postsListRelationFilter = {
    every?: Prisma.saved_postsWhereInput;
    some?: Prisma.saved_postsWhereInput;
    none?: Prisma.saved_postsWhereInput;
};
export type saved_postsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type saved_postsUser_idPost_idCompoundUniqueInput = {
    user_id: string;
    post_id: string;
};
export type saved_postsCountOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    post_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type saved_postsMaxOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    post_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type saved_postsMinOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    post_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type saved_postsCreateNestedManyWithoutPostsInput = {
    create?: Prisma.XOR<Prisma.saved_postsCreateWithoutPostsInput, Prisma.saved_postsUncheckedCreateWithoutPostsInput> | Prisma.saved_postsCreateWithoutPostsInput[] | Prisma.saved_postsUncheckedCreateWithoutPostsInput[];
    connectOrCreate?: Prisma.saved_postsCreateOrConnectWithoutPostsInput | Prisma.saved_postsCreateOrConnectWithoutPostsInput[];
    createMany?: Prisma.saved_postsCreateManyPostsInputEnvelope;
    connect?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
};
export type saved_postsUncheckedCreateNestedManyWithoutPostsInput = {
    create?: Prisma.XOR<Prisma.saved_postsCreateWithoutPostsInput, Prisma.saved_postsUncheckedCreateWithoutPostsInput> | Prisma.saved_postsCreateWithoutPostsInput[] | Prisma.saved_postsUncheckedCreateWithoutPostsInput[];
    connectOrCreate?: Prisma.saved_postsCreateOrConnectWithoutPostsInput | Prisma.saved_postsCreateOrConnectWithoutPostsInput[];
    createMany?: Prisma.saved_postsCreateManyPostsInputEnvelope;
    connect?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
};
export type saved_postsUpdateManyWithoutPostsNestedInput = {
    create?: Prisma.XOR<Prisma.saved_postsCreateWithoutPostsInput, Prisma.saved_postsUncheckedCreateWithoutPostsInput> | Prisma.saved_postsCreateWithoutPostsInput[] | Prisma.saved_postsUncheckedCreateWithoutPostsInput[];
    connectOrCreate?: Prisma.saved_postsCreateOrConnectWithoutPostsInput | Prisma.saved_postsCreateOrConnectWithoutPostsInput[];
    upsert?: Prisma.saved_postsUpsertWithWhereUniqueWithoutPostsInput | Prisma.saved_postsUpsertWithWhereUniqueWithoutPostsInput[];
    createMany?: Prisma.saved_postsCreateManyPostsInputEnvelope;
    set?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
    disconnect?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
    delete?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
    connect?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
    update?: Prisma.saved_postsUpdateWithWhereUniqueWithoutPostsInput | Prisma.saved_postsUpdateWithWhereUniqueWithoutPostsInput[];
    updateMany?: Prisma.saved_postsUpdateManyWithWhereWithoutPostsInput | Prisma.saved_postsUpdateManyWithWhereWithoutPostsInput[];
    deleteMany?: Prisma.saved_postsScalarWhereInput | Prisma.saved_postsScalarWhereInput[];
};
export type saved_postsUncheckedUpdateManyWithoutPostsNestedInput = {
    create?: Prisma.XOR<Prisma.saved_postsCreateWithoutPostsInput, Prisma.saved_postsUncheckedCreateWithoutPostsInput> | Prisma.saved_postsCreateWithoutPostsInput[] | Prisma.saved_postsUncheckedCreateWithoutPostsInput[];
    connectOrCreate?: Prisma.saved_postsCreateOrConnectWithoutPostsInput | Prisma.saved_postsCreateOrConnectWithoutPostsInput[];
    upsert?: Prisma.saved_postsUpsertWithWhereUniqueWithoutPostsInput | Prisma.saved_postsUpsertWithWhereUniqueWithoutPostsInput[];
    createMany?: Prisma.saved_postsCreateManyPostsInputEnvelope;
    set?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
    disconnect?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
    delete?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
    connect?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
    update?: Prisma.saved_postsUpdateWithWhereUniqueWithoutPostsInput | Prisma.saved_postsUpdateWithWhereUniqueWithoutPostsInput[];
    updateMany?: Prisma.saved_postsUpdateManyWithWhereWithoutPostsInput | Prisma.saved_postsUpdateManyWithWhereWithoutPostsInput[];
    deleteMany?: Prisma.saved_postsScalarWhereInput | Prisma.saved_postsScalarWhereInput[];
};
export type saved_postsCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.saved_postsCreateWithoutUsersInput, Prisma.saved_postsUncheckedCreateWithoutUsersInput> | Prisma.saved_postsCreateWithoutUsersInput[] | Prisma.saved_postsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.saved_postsCreateOrConnectWithoutUsersInput | Prisma.saved_postsCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.saved_postsCreateManyUsersInputEnvelope;
    connect?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
};
export type saved_postsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.saved_postsCreateWithoutUsersInput, Prisma.saved_postsUncheckedCreateWithoutUsersInput> | Prisma.saved_postsCreateWithoutUsersInput[] | Prisma.saved_postsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.saved_postsCreateOrConnectWithoutUsersInput | Prisma.saved_postsCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.saved_postsCreateManyUsersInputEnvelope;
    connect?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
};
export type saved_postsUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.saved_postsCreateWithoutUsersInput, Prisma.saved_postsUncheckedCreateWithoutUsersInput> | Prisma.saved_postsCreateWithoutUsersInput[] | Prisma.saved_postsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.saved_postsCreateOrConnectWithoutUsersInput | Prisma.saved_postsCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.saved_postsUpsertWithWhereUniqueWithoutUsersInput | Prisma.saved_postsUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.saved_postsCreateManyUsersInputEnvelope;
    set?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
    disconnect?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
    delete?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
    connect?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
    update?: Prisma.saved_postsUpdateWithWhereUniqueWithoutUsersInput | Prisma.saved_postsUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.saved_postsUpdateManyWithWhereWithoutUsersInput | Prisma.saved_postsUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.saved_postsScalarWhereInput | Prisma.saved_postsScalarWhereInput[];
};
export type saved_postsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.saved_postsCreateWithoutUsersInput, Prisma.saved_postsUncheckedCreateWithoutUsersInput> | Prisma.saved_postsCreateWithoutUsersInput[] | Prisma.saved_postsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.saved_postsCreateOrConnectWithoutUsersInput | Prisma.saved_postsCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.saved_postsUpsertWithWhereUniqueWithoutUsersInput | Prisma.saved_postsUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.saved_postsCreateManyUsersInputEnvelope;
    set?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
    disconnect?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
    delete?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
    connect?: Prisma.saved_postsWhereUniqueInput | Prisma.saved_postsWhereUniqueInput[];
    update?: Prisma.saved_postsUpdateWithWhereUniqueWithoutUsersInput | Prisma.saved_postsUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.saved_postsUpdateManyWithWhereWithoutUsersInput | Prisma.saved_postsUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.saved_postsScalarWhereInput | Prisma.saved_postsScalarWhereInput[];
};
export type saved_postsCreateWithoutPostsInput = {
    created_at?: Date | string;
    users: Prisma.usersCreateNestedOneWithoutSaved_postsInput;
};
export type saved_postsUncheckedCreateWithoutPostsInput = {
    user_id: string;
    created_at?: Date | string;
};
export type saved_postsCreateOrConnectWithoutPostsInput = {
    where: Prisma.saved_postsWhereUniqueInput;
    create: Prisma.XOR<Prisma.saved_postsCreateWithoutPostsInput, Prisma.saved_postsUncheckedCreateWithoutPostsInput>;
};
export type saved_postsCreateManyPostsInputEnvelope = {
    data: Prisma.saved_postsCreateManyPostsInput | Prisma.saved_postsCreateManyPostsInput[];
    skipDuplicates?: boolean;
};
export type saved_postsUpsertWithWhereUniqueWithoutPostsInput = {
    where: Prisma.saved_postsWhereUniqueInput;
    update: Prisma.XOR<Prisma.saved_postsUpdateWithoutPostsInput, Prisma.saved_postsUncheckedUpdateWithoutPostsInput>;
    create: Prisma.XOR<Prisma.saved_postsCreateWithoutPostsInput, Prisma.saved_postsUncheckedCreateWithoutPostsInput>;
};
export type saved_postsUpdateWithWhereUniqueWithoutPostsInput = {
    where: Prisma.saved_postsWhereUniqueInput;
    data: Prisma.XOR<Prisma.saved_postsUpdateWithoutPostsInput, Prisma.saved_postsUncheckedUpdateWithoutPostsInput>;
};
export type saved_postsUpdateManyWithWhereWithoutPostsInput = {
    where: Prisma.saved_postsScalarWhereInput;
    data: Prisma.XOR<Prisma.saved_postsUpdateManyMutationInput, Prisma.saved_postsUncheckedUpdateManyWithoutPostsInput>;
};
export type saved_postsScalarWhereInput = {
    AND?: Prisma.saved_postsScalarWhereInput | Prisma.saved_postsScalarWhereInput[];
    OR?: Prisma.saved_postsScalarWhereInput[];
    NOT?: Prisma.saved_postsScalarWhereInput | Prisma.saved_postsScalarWhereInput[];
    user_id?: Prisma.UuidFilter<"saved_posts"> | string;
    post_id?: Prisma.UuidFilter<"saved_posts"> | string;
    created_at?: Prisma.DateTimeFilter<"saved_posts"> | Date | string;
};
export type saved_postsCreateWithoutUsersInput = {
    created_at?: Date | string;
    posts: Prisma.postsCreateNestedOneWithoutSaved_postsInput;
};
export type saved_postsUncheckedCreateWithoutUsersInput = {
    post_id: string;
    created_at?: Date | string;
};
export type saved_postsCreateOrConnectWithoutUsersInput = {
    where: Prisma.saved_postsWhereUniqueInput;
    create: Prisma.XOR<Prisma.saved_postsCreateWithoutUsersInput, Prisma.saved_postsUncheckedCreateWithoutUsersInput>;
};
export type saved_postsCreateManyUsersInputEnvelope = {
    data: Prisma.saved_postsCreateManyUsersInput | Prisma.saved_postsCreateManyUsersInput[];
    skipDuplicates?: boolean;
};
export type saved_postsUpsertWithWhereUniqueWithoutUsersInput = {
    where: Prisma.saved_postsWhereUniqueInput;
    update: Prisma.XOR<Prisma.saved_postsUpdateWithoutUsersInput, Prisma.saved_postsUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.saved_postsCreateWithoutUsersInput, Prisma.saved_postsUncheckedCreateWithoutUsersInput>;
};
export type saved_postsUpdateWithWhereUniqueWithoutUsersInput = {
    where: Prisma.saved_postsWhereUniqueInput;
    data: Prisma.XOR<Prisma.saved_postsUpdateWithoutUsersInput, Prisma.saved_postsUncheckedUpdateWithoutUsersInput>;
};
export type saved_postsUpdateManyWithWhereWithoutUsersInput = {
    where: Prisma.saved_postsScalarWhereInput;
    data: Prisma.XOR<Prisma.saved_postsUpdateManyMutationInput, Prisma.saved_postsUncheckedUpdateManyWithoutUsersInput>;
};
export type saved_postsCreateManyPostsInput = {
    user_id: string;
    created_at?: Date | string;
};
export type saved_postsUpdateWithoutPostsInput = {
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users?: Prisma.usersUpdateOneRequiredWithoutSaved_postsNestedInput;
};
export type saved_postsUncheckedUpdateWithoutPostsInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type saved_postsUncheckedUpdateManyWithoutPostsInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type saved_postsCreateManyUsersInput = {
    post_id: string;
    created_at?: Date | string;
};
export type saved_postsUpdateWithoutUsersInput = {
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    posts?: Prisma.postsUpdateOneRequiredWithoutSaved_postsNestedInput;
};
export type saved_postsUncheckedUpdateWithoutUsersInput = {
    post_id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type saved_postsUncheckedUpdateManyWithoutUsersInput = {
    post_id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type saved_postsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    post_id?: boolean;
    created_at?: boolean;
    posts?: boolean | Prisma.postsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["saved_posts"]>;
export type saved_postsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    post_id?: boolean;
    created_at?: boolean;
    posts?: boolean | Prisma.postsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["saved_posts"]>;
export type saved_postsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    post_id?: boolean;
    created_at?: boolean;
    posts?: boolean | Prisma.postsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["saved_posts"]>;
export type saved_postsSelectScalar = {
    user_id?: boolean;
    post_id?: boolean;
    created_at?: boolean;
};
export type saved_postsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"user_id" | "post_id" | "created_at", ExtArgs["result"]["saved_posts"]>;
export type saved_postsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    posts?: boolean | Prisma.postsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type saved_postsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    posts?: boolean | Prisma.postsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type saved_postsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    posts?: boolean | Prisma.postsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type $saved_postsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "saved_posts";
    objects: {
        posts: Prisma.$postsPayload<ExtArgs>;
        users: Prisma.$usersPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        user_id: string;
        post_id: string;
        created_at: Date;
    }, ExtArgs["result"]["saved_posts"]>;
    composites: {};
};
export type saved_postsGetPayload<S extends boolean | null | undefined | saved_postsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$saved_postsPayload, S>;
export type saved_postsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<saved_postsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Saved_postsCountAggregateInputType | true;
};
export interface saved_postsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['saved_posts'];
        meta: {
            name: 'saved_posts';
        };
    };
    findUnique<T extends saved_postsFindUniqueArgs>(args: Prisma.SelectSubset<T, saved_postsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__saved_postsClient<runtime.Types.Result.GetResult<Prisma.$saved_postsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends saved_postsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, saved_postsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__saved_postsClient<runtime.Types.Result.GetResult<Prisma.$saved_postsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends saved_postsFindFirstArgs>(args?: Prisma.SelectSubset<T, saved_postsFindFirstArgs<ExtArgs>>): Prisma.Prisma__saved_postsClient<runtime.Types.Result.GetResult<Prisma.$saved_postsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends saved_postsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, saved_postsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__saved_postsClient<runtime.Types.Result.GetResult<Prisma.$saved_postsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends saved_postsFindManyArgs>(args?: Prisma.SelectSubset<T, saved_postsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$saved_postsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends saved_postsCreateArgs>(args: Prisma.SelectSubset<T, saved_postsCreateArgs<ExtArgs>>): Prisma.Prisma__saved_postsClient<runtime.Types.Result.GetResult<Prisma.$saved_postsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends saved_postsCreateManyArgs>(args?: Prisma.SelectSubset<T, saved_postsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends saved_postsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, saved_postsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$saved_postsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends saved_postsDeleteArgs>(args: Prisma.SelectSubset<T, saved_postsDeleteArgs<ExtArgs>>): Prisma.Prisma__saved_postsClient<runtime.Types.Result.GetResult<Prisma.$saved_postsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends saved_postsUpdateArgs>(args: Prisma.SelectSubset<T, saved_postsUpdateArgs<ExtArgs>>): Prisma.Prisma__saved_postsClient<runtime.Types.Result.GetResult<Prisma.$saved_postsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends saved_postsDeleteManyArgs>(args?: Prisma.SelectSubset<T, saved_postsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends saved_postsUpdateManyArgs>(args: Prisma.SelectSubset<T, saved_postsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends saved_postsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, saved_postsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$saved_postsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends saved_postsUpsertArgs>(args: Prisma.SelectSubset<T, saved_postsUpsertArgs<ExtArgs>>): Prisma.Prisma__saved_postsClient<runtime.Types.Result.GetResult<Prisma.$saved_postsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends saved_postsCountArgs>(args?: Prisma.Subset<T, saved_postsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Saved_postsCountAggregateOutputType> : number>;
    aggregate<T extends Saved_postsAggregateArgs>(args: Prisma.Subset<T, Saved_postsAggregateArgs>): Prisma.PrismaPromise<GetSaved_postsAggregateType<T>>;
    groupBy<T extends saved_postsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: saved_postsGroupByArgs['orderBy'];
    } : {
        orderBy?: saved_postsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, saved_postsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSaved_postsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: saved_postsFieldRefs;
}
export interface Prisma__saved_postsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    posts<T extends Prisma.postsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.postsDefaultArgs<ExtArgs>>): Prisma.Prisma__postsClient<runtime.Types.Result.GetResult<Prisma.$postsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    users<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface saved_postsFieldRefs {
    readonly user_id: Prisma.FieldRef<"saved_posts", 'String'>;
    readonly post_id: Prisma.FieldRef<"saved_posts", 'String'>;
    readonly created_at: Prisma.FieldRef<"saved_posts", 'DateTime'>;
}
export type saved_postsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.saved_postsSelect<ExtArgs> | null;
    omit?: Prisma.saved_postsOmit<ExtArgs> | null;
    include?: Prisma.saved_postsInclude<ExtArgs> | null;
    where: Prisma.saved_postsWhereUniqueInput;
};
export type saved_postsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.saved_postsSelect<ExtArgs> | null;
    omit?: Prisma.saved_postsOmit<ExtArgs> | null;
    include?: Prisma.saved_postsInclude<ExtArgs> | null;
    where: Prisma.saved_postsWhereUniqueInput;
};
export type saved_postsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type saved_postsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type saved_postsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type saved_postsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.saved_postsSelect<ExtArgs> | null;
    omit?: Prisma.saved_postsOmit<ExtArgs> | null;
    include?: Prisma.saved_postsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.saved_postsCreateInput, Prisma.saved_postsUncheckedCreateInput>;
};
export type saved_postsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.saved_postsCreateManyInput | Prisma.saved_postsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type saved_postsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.saved_postsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.saved_postsOmit<ExtArgs> | null;
    data: Prisma.saved_postsCreateManyInput | Prisma.saved_postsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.saved_postsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type saved_postsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.saved_postsSelect<ExtArgs> | null;
    omit?: Prisma.saved_postsOmit<ExtArgs> | null;
    include?: Prisma.saved_postsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.saved_postsUpdateInput, Prisma.saved_postsUncheckedUpdateInput>;
    where: Prisma.saved_postsWhereUniqueInput;
};
export type saved_postsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.saved_postsUpdateManyMutationInput, Prisma.saved_postsUncheckedUpdateManyInput>;
    where?: Prisma.saved_postsWhereInput;
    limit?: number;
};
export type saved_postsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.saved_postsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.saved_postsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.saved_postsUpdateManyMutationInput, Prisma.saved_postsUncheckedUpdateManyInput>;
    where?: Prisma.saved_postsWhereInput;
    limit?: number;
    include?: Prisma.saved_postsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type saved_postsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.saved_postsSelect<ExtArgs> | null;
    omit?: Prisma.saved_postsOmit<ExtArgs> | null;
    include?: Prisma.saved_postsInclude<ExtArgs> | null;
    where: Prisma.saved_postsWhereUniqueInput;
    create: Prisma.XOR<Prisma.saved_postsCreateInput, Prisma.saved_postsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.saved_postsUpdateInput, Prisma.saved_postsUncheckedUpdateInput>;
};
export type saved_postsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.saved_postsSelect<ExtArgs> | null;
    omit?: Prisma.saved_postsOmit<ExtArgs> | null;
    include?: Prisma.saved_postsInclude<ExtArgs> | null;
    where: Prisma.saved_postsWhereUniqueInput;
};
export type saved_postsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.saved_postsWhereInput;
    limit?: number;
};
export type saved_postsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.saved_postsSelect<ExtArgs> | null;
    omit?: Prisma.saved_postsOmit<ExtArgs> | null;
    include?: Prisma.saved_postsInclude<ExtArgs> | null;
};
