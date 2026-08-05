import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type followsModel = runtime.Types.Result.DefaultSelection<Prisma.$followsPayload>;
export type AggregateFollows = {
    _count: FollowsCountAggregateOutputType | null;
    _min: FollowsMinAggregateOutputType | null;
    _max: FollowsMaxAggregateOutputType | null;
};
export type FollowsMinAggregateOutputType = {
    follower_id: string | null;
    following_id: string | null;
    created_at: Date | null;
};
export type FollowsMaxAggregateOutputType = {
    follower_id: string | null;
    following_id: string | null;
    created_at: Date | null;
};
export type FollowsCountAggregateOutputType = {
    follower_id: number;
    following_id: number;
    created_at: number;
    _all: number;
};
export type FollowsMinAggregateInputType = {
    follower_id?: true;
    following_id?: true;
    created_at?: true;
};
export type FollowsMaxAggregateInputType = {
    follower_id?: true;
    following_id?: true;
    created_at?: true;
};
export type FollowsCountAggregateInputType = {
    follower_id?: true;
    following_id?: true;
    created_at?: true;
    _all?: true;
};
export type FollowsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.followsWhereInput;
    orderBy?: Prisma.followsOrderByWithRelationInput | Prisma.followsOrderByWithRelationInput[];
    cursor?: Prisma.followsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | FollowsCountAggregateInputType;
    _min?: FollowsMinAggregateInputType;
    _max?: FollowsMaxAggregateInputType;
};
export type GetFollowsAggregateType<T extends FollowsAggregateArgs> = {
    [P in keyof T & keyof AggregateFollows]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFollows[P]> : Prisma.GetScalarType<T[P], AggregateFollows[P]>;
};
export type followsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.followsWhereInput;
    orderBy?: Prisma.followsOrderByWithAggregationInput | Prisma.followsOrderByWithAggregationInput[];
    by: Prisma.FollowsScalarFieldEnum[] | Prisma.FollowsScalarFieldEnum;
    having?: Prisma.followsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FollowsCountAggregateInputType | true;
    _min?: FollowsMinAggregateInputType;
    _max?: FollowsMaxAggregateInputType;
};
export type FollowsGroupByOutputType = {
    follower_id: string;
    following_id: string;
    created_at: Date;
    _count: FollowsCountAggregateOutputType | null;
    _min: FollowsMinAggregateOutputType | null;
    _max: FollowsMaxAggregateOutputType | null;
};
export type GetFollowsGroupByPayload<T extends followsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FollowsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FollowsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FollowsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FollowsGroupByOutputType[P]>;
}>>;
export type followsWhereInput = {
    AND?: Prisma.followsWhereInput | Prisma.followsWhereInput[];
    OR?: Prisma.followsWhereInput[];
    NOT?: Prisma.followsWhereInput | Prisma.followsWhereInput[];
    follower_id?: Prisma.UuidFilter<"follows"> | string;
    following_id?: Prisma.UuidFilter<"follows"> | string;
    created_at?: Prisma.DateTimeFilter<"follows"> | Date | string;
    users_follows_follower_idTousers?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    users_follows_following_idTousers?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
};
export type followsOrderByWithRelationInput = {
    follower_id?: Prisma.SortOrder;
    following_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    users_follows_follower_idTousers?: Prisma.usersOrderByWithRelationInput;
    users_follows_following_idTousers?: Prisma.usersOrderByWithRelationInput;
};
export type followsWhereUniqueInput = Prisma.AtLeast<{
    follower_id_following_id?: Prisma.followsFollower_idFollowing_idCompoundUniqueInput;
    AND?: Prisma.followsWhereInput | Prisma.followsWhereInput[];
    OR?: Prisma.followsWhereInput[];
    NOT?: Prisma.followsWhereInput | Prisma.followsWhereInput[];
    follower_id?: Prisma.UuidFilter<"follows"> | string;
    following_id?: Prisma.UuidFilter<"follows"> | string;
    created_at?: Prisma.DateTimeFilter<"follows"> | Date | string;
    users_follows_follower_idTousers?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
    users_follows_following_idTousers?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
}, "follower_id_following_id">;
export type followsOrderByWithAggregationInput = {
    follower_id?: Prisma.SortOrder;
    following_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    _count?: Prisma.followsCountOrderByAggregateInput;
    _max?: Prisma.followsMaxOrderByAggregateInput;
    _min?: Prisma.followsMinOrderByAggregateInput;
};
export type followsScalarWhereWithAggregatesInput = {
    AND?: Prisma.followsScalarWhereWithAggregatesInput | Prisma.followsScalarWhereWithAggregatesInput[];
    OR?: Prisma.followsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.followsScalarWhereWithAggregatesInput | Prisma.followsScalarWhereWithAggregatesInput[];
    follower_id?: Prisma.UuidWithAggregatesFilter<"follows"> | string;
    following_id?: Prisma.UuidWithAggregatesFilter<"follows"> | string;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"follows"> | Date | string;
};
export type followsCreateInput = {
    created_at?: Date | string;
    users_follows_follower_idTousers: Prisma.usersCreateNestedOneWithoutFollows_follows_follower_idTousersInput;
    users_follows_following_idTousers: Prisma.usersCreateNestedOneWithoutFollows_follows_following_idTousersInput;
};
export type followsUncheckedCreateInput = {
    follower_id: string;
    following_id: string;
    created_at?: Date | string;
};
export type followsUpdateInput = {
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users_follows_follower_idTousers?: Prisma.usersUpdateOneRequiredWithoutFollows_follows_follower_idTousersNestedInput;
    users_follows_following_idTousers?: Prisma.usersUpdateOneRequiredWithoutFollows_follows_following_idTousersNestedInput;
};
export type followsUncheckedUpdateInput = {
    follower_id?: Prisma.StringFieldUpdateOperationsInput | string;
    following_id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type followsCreateManyInput = {
    follower_id: string;
    following_id: string;
    created_at?: Date | string;
};
export type followsUpdateManyMutationInput = {
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type followsUncheckedUpdateManyInput = {
    follower_id?: Prisma.StringFieldUpdateOperationsInput | string;
    following_id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type followsFollower_idFollowing_idCompoundUniqueInput = {
    follower_id: string;
    following_id: string;
};
export type followsCountOrderByAggregateInput = {
    follower_id?: Prisma.SortOrder;
    following_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type followsMaxOrderByAggregateInput = {
    follower_id?: Prisma.SortOrder;
    following_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type followsMinOrderByAggregateInput = {
    follower_id?: Prisma.SortOrder;
    following_id?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type FollowsListRelationFilter = {
    every?: Prisma.followsWhereInput;
    some?: Prisma.followsWhereInput;
    none?: Prisma.followsWhereInput;
};
export type followsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type followsCreateNestedManyWithoutUsers_follows_follower_idTousersInput = {
    create?: Prisma.XOR<Prisma.followsCreateWithoutUsers_follows_follower_idTousersInput, Prisma.followsUncheckedCreateWithoutUsers_follows_follower_idTousersInput> | Prisma.followsCreateWithoutUsers_follows_follower_idTousersInput[] | Prisma.followsUncheckedCreateWithoutUsers_follows_follower_idTousersInput[];
    connectOrCreate?: Prisma.followsCreateOrConnectWithoutUsers_follows_follower_idTousersInput | Prisma.followsCreateOrConnectWithoutUsers_follows_follower_idTousersInput[];
    createMany?: Prisma.followsCreateManyUsers_follows_follower_idTousersInputEnvelope;
    connect?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
};
export type followsCreateNestedManyWithoutUsers_follows_following_idTousersInput = {
    create?: Prisma.XOR<Prisma.followsCreateWithoutUsers_follows_following_idTousersInput, Prisma.followsUncheckedCreateWithoutUsers_follows_following_idTousersInput> | Prisma.followsCreateWithoutUsers_follows_following_idTousersInput[] | Prisma.followsUncheckedCreateWithoutUsers_follows_following_idTousersInput[];
    connectOrCreate?: Prisma.followsCreateOrConnectWithoutUsers_follows_following_idTousersInput | Prisma.followsCreateOrConnectWithoutUsers_follows_following_idTousersInput[];
    createMany?: Prisma.followsCreateManyUsers_follows_following_idTousersInputEnvelope;
    connect?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
};
export type followsUncheckedCreateNestedManyWithoutUsers_follows_follower_idTousersInput = {
    create?: Prisma.XOR<Prisma.followsCreateWithoutUsers_follows_follower_idTousersInput, Prisma.followsUncheckedCreateWithoutUsers_follows_follower_idTousersInput> | Prisma.followsCreateWithoutUsers_follows_follower_idTousersInput[] | Prisma.followsUncheckedCreateWithoutUsers_follows_follower_idTousersInput[];
    connectOrCreate?: Prisma.followsCreateOrConnectWithoutUsers_follows_follower_idTousersInput | Prisma.followsCreateOrConnectWithoutUsers_follows_follower_idTousersInput[];
    createMany?: Prisma.followsCreateManyUsers_follows_follower_idTousersInputEnvelope;
    connect?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
};
export type followsUncheckedCreateNestedManyWithoutUsers_follows_following_idTousersInput = {
    create?: Prisma.XOR<Prisma.followsCreateWithoutUsers_follows_following_idTousersInput, Prisma.followsUncheckedCreateWithoutUsers_follows_following_idTousersInput> | Prisma.followsCreateWithoutUsers_follows_following_idTousersInput[] | Prisma.followsUncheckedCreateWithoutUsers_follows_following_idTousersInput[];
    connectOrCreate?: Prisma.followsCreateOrConnectWithoutUsers_follows_following_idTousersInput | Prisma.followsCreateOrConnectWithoutUsers_follows_following_idTousersInput[];
    createMany?: Prisma.followsCreateManyUsers_follows_following_idTousersInputEnvelope;
    connect?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
};
export type followsUpdateManyWithoutUsers_follows_follower_idTousersNestedInput = {
    create?: Prisma.XOR<Prisma.followsCreateWithoutUsers_follows_follower_idTousersInput, Prisma.followsUncheckedCreateWithoutUsers_follows_follower_idTousersInput> | Prisma.followsCreateWithoutUsers_follows_follower_idTousersInput[] | Prisma.followsUncheckedCreateWithoutUsers_follows_follower_idTousersInput[];
    connectOrCreate?: Prisma.followsCreateOrConnectWithoutUsers_follows_follower_idTousersInput | Prisma.followsCreateOrConnectWithoutUsers_follows_follower_idTousersInput[];
    upsert?: Prisma.followsUpsertWithWhereUniqueWithoutUsers_follows_follower_idTousersInput | Prisma.followsUpsertWithWhereUniqueWithoutUsers_follows_follower_idTousersInput[];
    createMany?: Prisma.followsCreateManyUsers_follows_follower_idTousersInputEnvelope;
    set?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
    disconnect?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
    delete?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
    connect?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
    update?: Prisma.followsUpdateWithWhereUniqueWithoutUsers_follows_follower_idTousersInput | Prisma.followsUpdateWithWhereUniqueWithoutUsers_follows_follower_idTousersInput[];
    updateMany?: Prisma.followsUpdateManyWithWhereWithoutUsers_follows_follower_idTousersInput | Prisma.followsUpdateManyWithWhereWithoutUsers_follows_follower_idTousersInput[];
    deleteMany?: Prisma.followsScalarWhereInput | Prisma.followsScalarWhereInput[];
};
export type followsUpdateManyWithoutUsers_follows_following_idTousersNestedInput = {
    create?: Prisma.XOR<Prisma.followsCreateWithoutUsers_follows_following_idTousersInput, Prisma.followsUncheckedCreateWithoutUsers_follows_following_idTousersInput> | Prisma.followsCreateWithoutUsers_follows_following_idTousersInput[] | Prisma.followsUncheckedCreateWithoutUsers_follows_following_idTousersInput[];
    connectOrCreate?: Prisma.followsCreateOrConnectWithoutUsers_follows_following_idTousersInput | Prisma.followsCreateOrConnectWithoutUsers_follows_following_idTousersInput[];
    upsert?: Prisma.followsUpsertWithWhereUniqueWithoutUsers_follows_following_idTousersInput | Prisma.followsUpsertWithWhereUniqueWithoutUsers_follows_following_idTousersInput[];
    createMany?: Prisma.followsCreateManyUsers_follows_following_idTousersInputEnvelope;
    set?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
    disconnect?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
    delete?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
    connect?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
    update?: Prisma.followsUpdateWithWhereUniqueWithoutUsers_follows_following_idTousersInput | Prisma.followsUpdateWithWhereUniqueWithoutUsers_follows_following_idTousersInput[];
    updateMany?: Prisma.followsUpdateManyWithWhereWithoutUsers_follows_following_idTousersInput | Prisma.followsUpdateManyWithWhereWithoutUsers_follows_following_idTousersInput[];
    deleteMany?: Prisma.followsScalarWhereInput | Prisma.followsScalarWhereInput[];
};
export type followsUncheckedUpdateManyWithoutUsers_follows_follower_idTousersNestedInput = {
    create?: Prisma.XOR<Prisma.followsCreateWithoutUsers_follows_follower_idTousersInput, Prisma.followsUncheckedCreateWithoutUsers_follows_follower_idTousersInput> | Prisma.followsCreateWithoutUsers_follows_follower_idTousersInput[] | Prisma.followsUncheckedCreateWithoutUsers_follows_follower_idTousersInput[];
    connectOrCreate?: Prisma.followsCreateOrConnectWithoutUsers_follows_follower_idTousersInput | Prisma.followsCreateOrConnectWithoutUsers_follows_follower_idTousersInput[];
    upsert?: Prisma.followsUpsertWithWhereUniqueWithoutUsers_follows_follower_idTousersInput | Prisma.followsUpsertWithWhereUniqueWithoutUsers_follows_follower_idTousersInput[];
    createMany?: Prisma.followsCreateManyUsers_follows_follower_idTousersInputEnvelope;
    set?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
    disconnect?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
    delete?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
    connect?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
    update?: Prisma.followsUpdateWithWhereUniqueWithoutUsers_follows_follower_idTousersInput | Prisma.followsUpdateWithWhereUniqueWithoutUsers_follows_follower_idTousersInput[];
    updateMany?: Prisma.followsUpdateManyWithWhereWithoutUsers_follows_follower_idTousersInput | Prisma.followsUpdateManyWithWhereWithoutUsers_follows_follower_idTousersInput[];
    deleteMany?: Prisma.followsScalarWhereInput | Prisma.followsScalarWhereInput[];
};
export type followsUncheckedUpdateManyWithoutUsers_follows_following_idTousersNestedInput = {
    create?: Prisma.XOR<Prisma.followsCreateWithoutUsers_follows_following_idTousersInput, Prisma.followsUncheckedCreateWithoutUsers_follows_following_idTousersInput> | Prisma.followsCreateWithoutUsers_follows_following_idTousersInput[] | Prisma.followsUncheckedCreateWithoutUsers_follows_following_idTousersInput[];
    connectOrCreate?: Prisma.followsCreateOrConnectWithoutUsers_follows_following_idTousersInput | Prisma.followsCreateOrConnectWithoutUsers_follows_following_idTousersInput[];
    upsert?: Prisma.followsUpsertWithWhereUniqueWithoutUsers_follows_following_idTousersInput | Prisma.followsUpsertWithWhereUniqueWithoutUsers_follows_following_idTousersInput[];
    createMany?: Prisma.followsCreateManyUsers_follows_following_idTousersInputEnvelope;
    set?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
    disconnect?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
    delete?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
    connect?: Prisma.followsWhereUniqueInput | Prisma.followsWhereUniqueInput[];
    update?: Prisma.followsUpdateWithWhereUniqueWithoutUsers_follows_following_idTousersInput | Prisma.followsUpdateWithWhereUniqueWithoutUsers_follows_following_idTousersInput[];
    updateMany?: Prisma.followsUpdateManyWithWhereWithoutUsers_follows_following_idTousersInput | Prisma.followsUpdateManyWithWhereWithoutUsers_follows_following_idTousersInput[];
    deleteMany?: Prisma.followsScalarWhereInput | Prisma.followsScalarWhereInput[];
};
export type followsCreateWithoutUsers_follows_follower_idTousersInput = {
    created_at?: Date | string;
    users_follows_following_idTousers: Prisma.usersCreateNestedOneWithoutFollows_follows_following_idTousersInput;
};
export type followsUncheckedCreateWithoutUsers_follows_follower_idTousersInput = {
    following_id: string;
    created_at?: Date | string;
};
export type followsCreateOrConnectWithoutUsers_follows_follower_idTousersInput = {
    where: Prisma.followsWhereUniqueInput;
    create: Prisma.XOR<Prisma.followsCreateWithoutUsers_follows_follower_idTousersInput, Prisma.followsUncheckedCreateWithoutUsers_follows_follower_idTousersInput>;
};
export type followsCreateManyUsers_follows_follower_idTousersInputEnvelope = {
    data: Prisma.followsCreateManyUsers_follows_follower_idTousersInput | Prisma.followsCreateManyUsers_follows_follower_idTousersInput[];
    skipDuplicates?: boolean;
};
export type followsCreateWithoutUsers_follows_following_idTousersInput = {
    created_at?: Date | string;
    users_follows_follower_idTousers: Prisma.usersCreateNestedOneWithoutFollows_follows_follower_idTousersInput;
};
export type followsUncheckedCreateWithoutUsers_follows_following_idTousersInput = {
    follower_id: string;
    created_at?: Date | string;
};
export type followsCreateOrConnectWithoutUsers_follows_following_idTousersInput = {
    where: Prisma.followsWhereUniqueInput;
    create: Prisma.XOR<Prisma.followsCreateWithoutUsers_follows_following_idTousersInput, Prisma.followsUncheckedCreateWithoutUsers_follows_following_idTousersInput>;
};
export type followsCreateManyUsers_follows_following_idTousersInputEnvelope = {
    data: Prisma.followsCreateManyUsers_follows_following_idTousersInput | Prisma.followsCreateManyUsers_follows_following_idTousersInput[];
    skipDuplicates?: boolean;
};
export type followsUpsertWithWhereUniqueWithoutUsers_follows_follower_idTousersInput = {
    where: Prisma.followsWhereUniqueInput;
    update: Prisma.XOR<Prisma.followsUpdateWithoutUsers_follows_follower_idTousersInput, Prisma.followsUncheckedUpdateWithoutUsers_follows_follower_idTousersInput>;
    create: Prisma.XOR<Prisma.followsCreateWithoutUsers_follows_follower_idTousersInput, Prisma.followsUncheckedCreateWithoutUsers_follows_follower_idTousersInput>;
};
export type followsUpdateWithWhereUniqueWithoutUsers_follows_follower_idTousersInput = {
    where: Prisma.followsWhereUniqueInput;
    data: Prisma.XOR<Prisma.followsUpdateWithoutUsers_follows_follower_idTousersInput, Prisma.followsUncheckedUpdateWithoutUsers_follows_follower_idTousersInput>;
};
export type followsUpdateManyWithWhereWithoutUsers_follows_follower_idTousersInput = {
    where: Prisma.followsScalarWhereInput;
    data: Prisma.XOR<Prisma.followsUpdateManyMutationInput, Prisma.followsUncheckedUpdateManyWithoutUsers_follows_follower_idTousersInput>;
};
export type followsScalarWhereInput = {
    AND?: Prisma.followsScalarWhereInput | Prisma.followsScalarWhereInput[];
    OR?: Prisma.followsScalarWhereInput[];
    NOT?: Prisma.followsScalarWhereInput | Prisma.followsScalarWhereInput[];
    follower_id?: Prisma.UuidFilter<"follows"> | string;
    following_id?: Prisma.UuidFilter<"follows"> | string;
    created_at?: Prisma.DateTimeFilter<"follows"> | Date | string;
};
export type followsUpsertWithWhereUniqueWithoutUsers_follows_following_idTousersInput = {
    where: Prisma.followsWhereUniqueInput;
    update: Prisma.XOR<Prisma.followsUpdateWithoutUsers_follows_following_idTousersInput, Prisma.followsUncheckedUpdateWithoutUsers_follows_following_idTousersInput>;
    create: Prisma.XOR<Prisma.followsCreateWithoutUsers_follows_following_idTousersInput, Prisma.followsUncheckedCreateWithoutUsers_follows_following_idTousersInput>;
};
export type followsUpdateWithWhereUniqueWithoutUsers_follows_following_idTousersInput = {
    where: Prisma.followsWhereUniqueInput;
    data: Prisma.XOR<Prisma.followsUpdateWithoutUsers_follows_following_idTousersInput, Prisma.followsUncheckedUpdateWithoutUsers_follows_following_idTousersInput>;
};
export type followsUpdateManyWithWhereWithoutUsers_follows_following_idTousersInput = {
    where: Prisma.followsScalarWhereInput;
    data: Prisma.XOR<Prisma.followsUpdateManyMutationInput, Prisma.followsUncheckedUpdateManyWithoutUsers_follows_following_idTousersInput>;
};
export type followsCreateManyUsers_follows_follower_idTousersInput = {
    following_id: string;
    created_at?: Date | string;
};
export type followsCreateManyUsers_follows_following_idTousersInput = {
    follower_id: string;
    created_at?: Date | string;
};
export type followsUpdateWithoutUsers_follows_follower_idTousersInput = {
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users_follows_following_idTousers?: Prisma.usersUpdateOneRequiredWithoutFollows_follows_following_idTousersNestedInput;
};
export type followsUncheckedUpdateWithoutUsers_follows_follower_idTousersInput = {
    following_id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type followsUncheckedUpdateManyWithoutUsers_follows_follower_idTousersInput = {
    following_id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type followsUpdateWithoutUsers_follows_following_idTousersInput = {
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    users_follows_follower_idTousers?: Prisma.usersUpdateOneRequiredWithoutFollows_follows_follower_idTousersNestedInput;
};
export type followsUncheckedUpdateWithoutUsers_follows_following_idTousersInput = {
    follower_id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type followsUncheckedUpdateManyWithoutUsers_follows_following_idTousersInput = {
    follower_id?: Prisma.StringFieldUpdateOperationsInput | string;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type followsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    follower_id?: boolean;
    following_id?: boolean;
    created_at?: boolean;
    users_follows_follower_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    users_follows_following_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["follows"]>;
export type followsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    follower_id?: boolean;
    following_id?: boolean;
    created_at?: boolean;
    users_follows_follower_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    users_follows_following_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["follows"]>;
export type followsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    follower_id?: boolean;
    following_id?: boolean;
    created_at?: boolean;
    users_follows_follower_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    users_follows_following_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["follows"]>;
export type followsSelectScalar = {
    follower_id?: boolean;
    following_id?: boolean;
    created_at?: boolean;
};
export type followsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"follower_id" | "following_id" | "created_at", ExtArgs["result"]["follows"]>;
export type followsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users_follows_follower_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    users_follows_following_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type followsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users_follows_follower_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    users_follows_following_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type followsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users_follows_follower_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
    users_follows_following_idTousers?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type $followsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "follows";
    objects: {
        users_follows_follower_idTousers: Prisma.$usersPayload<ExtArgs>;
        users_follows_following_idTousers: Prisma.$usersPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        follower_id: string;
        following_id: string;
        created_at: Date;
    }, ExtArgs["result"]["follows"]>;
    composites: {};
};
export type followsGetPayload<S extends boolean | null | undefined | followsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$followsPayload, S>;
export type followsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<followsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FollowsCountAggregateInputType | true;
};
export interface followsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['follows'];
        meta: {
            name: 'follows';
        };
    };
    findUnique<T extends followsFindUniqueArgs>(args: Prisma.SelectSubset<T, followsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__followsClient<runtime.Types.Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends followsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, followsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__followsClient<runtime.Types.Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends followsFindFirstArgs>(args?: Prisma.SelectSubset<T, followsFindFirstArgs<ExtArgs>>): Prisma.Prisma__followsClient<runtime.Types.Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends followsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, followsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__followsClient<runtime.Types.Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends followsFindManyArgs>(args?: Prisma.SelectSubset<T, followsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends followsCreateArgs>(args: Prisma.SelectSubset<T, followsCreateArgs<ExtArgs>>): Prisma.Prisma__followsClient<runtime.Types.Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends followsCreateManyArgs>(args?: Prisma.SelectSubset<T, followsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends followsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, followsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends followsDeleteArgs>(args: Prisma.SelectSubset<T, followsDeleteArgs<ExtArgs>>): Prisma.Prisma__followsClient<runtime.Types.Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends followsUpdateArgs>(args: Prisma.SelectSubset<T, followsUpdateArgs<ExtArgs>>): Prisma.Prisma__followsClient<runtime.Types.Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends followsDeleteManyArgs>(args?: Prisma.SelectSubset<T, followsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends followsUpdateManyArgs>(args: Prisma.SelectSubset<T, followsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends followsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, followsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends followsUpsertArgs>(args: Prisma.SelectSubset<T, followsUpsertArgs<ExtArgs>>): Prisma.Prisma__followsClient<runtime.Types.Result.GetResult<Prisma.$followsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends followsCountArgs>(args?: Prisma.Subset<T, followsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FollowsCountAggregateOutputType> : number>;
    aggregate<T extends FollowsAggregateArgs>(args: Prisma.Subset<T, FollowsAggregateArgs>): Prisma.PrismaPromise<GetFollowsAggregateType<T>>;
    groupBy<T extends followsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: followsGroupByArgs['orderBy'];
    } : {
        orderBy?: followsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, followsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFollowsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: followsFieldRefs;
}
export interface Prisma__followsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    users_follows_follower_idTousers<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    users_follows_following_idTousers<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface followsFieldRefs {
    readonly follower_id: Prisma.FieldRef<"follows", 'String'>;
    readonly following_id: Prisma.FieldRef<"follows", 'String'>;
    readonly created_at: Prisma.FieldRef<"follows", 'DateTime'>;
}
export type followsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.followsSelect<ExtArgs> | null;
    omit?: Prisma.followsOmit<ExtArgs> | null;
    include?: Prisma.followsInclude<ExtArgs> | null;
    where: Prisma.followsWhereUniqueInput;
};
export type followsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.followsSelect<ExtArgs> | null;
    omit?: Prisma.followsOmit<ExtArgs> | null;
    include?: Prisma.followsInclude<ExtArgs> | null;
    where: Prisma.followsWhereUniqueInput;
};
export type followsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.followsSelect<ExtArgs> | null;
    omit?: Prisma.followsOmit<ExtArgs> | null;
    include?: Prisma.followsInclude<ExtArgs> | null;
    where?: Prisma.followsWhereInput;
    orderBy?: Prisma.followsOrderByWithRelationInput | Prisma.followsOrderByWithRelationInput[];
    cursor?: Prisma.followsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FollowsScalarFieldEnum | Prisma.FollowsScalarFieldEnum[];
};
export type followsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.followsSelect<ExtArgs> | null;
    omit?: Prisma.followsOmit<ExtArgs> | null;
    include?: Prisma.followsInclude<ExtArgs> | null;
    where?: Prisma.followsWhereInput;
    orderBy?: Prisma.followsOrderByWithRelationInput | Prisma.followsOrderByWithRelationInput[];
    cursor?: Prisma.followsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FollowsScalarFieldEnum | Prisma.FollowsScalarFieldEnum[];
};
export type followsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.followsSelect<ExtArgs> | null;
    omit?: Prisma.followsOmit<ExtArgs> | null;
    include?: Prisma.followsInclude<ExtArgs> | null;
    where?: Prisma.followsWhereInput;
    orderBy?: Prisma.followsOrderByWithRelationInput | Prisma.followsOrderByWithRelationInput[];
    cursor?: Prisma.followsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FollowsScalarFieldEnum | Prisma.FollowsScalarFieldEnum[];
};
export type followsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.followsSelect<ExtArgs> | null;
    omit?: Prisma.followsOmit<ExtArgs> | null;
    include?: Prisma.followsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.followsCreateInput, Prisma.followsUncheckedCreateInput>;
};
export type followsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.followsCreateManyInput | Prisma.followsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type followsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.followsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.followsOmit<ExtArgs> | null;
    data: Prisma.followsCreateManyInput | Prisma.followsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.followsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type followsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.followsSelect<ExtArgs> | null;
    omit?: Prisma.followsOmit<ExtArgs> | null;
    include?: Prisma.followsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.followsUpdateInput, Prisma.followsUncheckedUpdateInput>;
    where: Prisma.followsWhereUniqueInput;
};
export type followsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.followsUpdateManyMutationInput, Prisma.followsUncheckedUpdateManyInput>;
    where?: Prisma.followsWhereInput;
    limit?: number;
};
export type followsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.followsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.followsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.followsUpdateManyMutationInput, Prisma.followsUncheckedUpdateManyInput>;
    where?: Prisma.followsWhereInput;
    limit?: number;
    include?: Prisma.followsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type followsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.followsSelect<ExtArgs> | null;
    omit?: Prisma.followsOmit<ExtArgs> | null;
    include?: Prisma.followsInclude<ExtArgs> | null;
    where: Prisma.followsWhereUniqueInput;
    create: Prisma.XOR<Prisma.followsCreateInput, Prisma.followsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.followsUpdateInput, Prisma.followsUncheckedUpdateInput>;
};
export type followsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.followsSelect<ExtArgs> | null;
    omit?: Prisma.followsOmit<ExtArgs> | null;
    include?: Prisma.followsInclude<ExtArgs> | null;
    where: Prisma.followsWhereUniqueInput;
};
export type followsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.followsWhereInput;
    limit?: number;
};
export type followsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.followsSelect<ExtArgs> | null;
    omit?: Prisma.followsOmit<ExtArgs> | null;
    include?: Prisma.followsInclude<ExtArgs> | null;
};
