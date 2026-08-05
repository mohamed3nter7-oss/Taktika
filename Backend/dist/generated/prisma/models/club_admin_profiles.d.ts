import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type club_admin_profilesModel = runtime.Types.Result.DefaultSelection<Prisma.$club_admin_profilesPayload>;
export type AggregateClub_admin_profiles = {
    _count: Club_admin_profilesCountAggregateOutputType | null;
    _min: Club_admin_profilesMinAggregateOutputType | null;
    _max: Club_admin_profilesMaxAggregateOutputType | null;
};
export type Club_admin_profilesMinAggregateOutputType = {
    user_id: string | null;
    club_id: string | null;
    position_title: string | null;
};
export type Club_admin_profilesMaxAggregateOutputType = {
    user_id: string | null;
    club_id: string | null;
    position_title: string | null;
};
export type Club_admin_profilesCountAggregateOutputType = {
    user_id: number;
    club_id: number;
    position_title: number;
    _all: number;
};
export type Club_admin_profilesMinAggregateInputType = {
    user_id?: true;
    club_id?: true;
    position_title?: true;
};
export type Club_admin_profilesMaxAggregateInputType = {
    user_id?: true;
    club_id?: true;
    position_title?: true;
};
export type Club_admin_profilesCountAggregateInputType = {
    user_id?: true;
    club_id?: true;
    position_title?: true;
    _all?: true;
};
export type Club_admin_profilesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.club_admin_profilesWhereInput;
    orderBy?: Prisma.club_admin_profilesOrderByWithRelationInput | Prisma.club_admin_profilesOrderByWithRelationInput[];
    cursor?: Prisma.club_admin_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | Club_admin_profilesCountAggregateInputType;
    _min?: Club_admin_profilesMinAggregateInputType;
    _max?: Club_admin_profilesMaxAggregateInputType;
};
export type GetClub_admin_profilesAggregateType<T extends Club_admin_profilesAggregateArgs> = {
    [P in keyof T & keyof AggregateClub_admin_profiles]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateClub_admin_profiles[P]> : Prisma.GetScalarType<T[P], AggregateClub_admin_profiles[P]>;
};
export type club_admin_profilesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.club_admin_profilesWhereInput;
    orderBy?: Prisma.club_admin_profilesOrderByWithAggregationInput | Prisma.club_admin_profilesOrderByWithAggregationInput[];
    by: Prisma.Club_admin_profilesScalarFieldEnum[] | Prisma.Club_admin_profilesScalarFieldEnum;
    having?: Prisma.club_admin_profilesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Club_admin_profilesCountAggregateInputType | true;
    _min?: Club_admin_profilesMinAggregateInputType;
    _max?: Club_admin_profilesMaxAggregateInputType;
};
export type Club_admin_profilesGroupByOutputType = {
    user_id: string;
    club_id: string;
    position_title: string | null;
    _count: Club_admin_profilesCountAggregateOutputType | null;
    _min: Club_admin_profilesMinAggregateOutputType | null;
    _max: Club_admin_profilesMaxAggregateOutputType | null;
};
export type GetClub_admin_profilesGroupByPayload<T extends club_admin_profilesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Club_admin_profilesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Club_admin_profilesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Club_admin_profilesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Club_admin_profilesGroupByOutputType[P]>;
}>>;
export type club_admin_profilesWhereInput = {
    AND?: Prisma.club_admin_profilesWhereInput | Prisma.club_admin_profilesWhereInput[];
    OR?: Prisma.club_admin_profilesWhereInput[];
    NOT?: Prisma.club_admin_profilesWhereInput | Prisma.club_admin_profilesWhereInput[];
    user_id?: Prisma.UuidFilter<"club_admin_profiles"> | string;
    club_id?: Prisma.UuidFilter<"club_admin_profiles"> | string;
    position_title?: Prisma.StringNullableFilter<"club_admin_profiles"> | string | null;
    clubs?: Prisma.XOR<Prisma.ClubsScalarRelationFilter, Prisma.clubsWhereInput>;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
};
export type club_admin_profilesOrderByWithRelationInput = {
    user_id?: Prisma.SortOrder;
    club_id?: Prisma.SortOrder;
    position_title?: Prisma.SortOrderInput | Prisma.SortOrder;
    clubs?: Prisma.clubsOrderByWithRelationInput;
    users?: Prisma.usersOrderByWithRelationInput;
};
export type club_admin_profilesWhereUniqueInput = Prisma.AtLeast<{
    user_id?: string;
    AND?: Prisma.club_admin_profilesWhereInput | Prisma.club_admin_profilesWhereInput[];
    OR?: Prisma.club_admin_profilesWhereInput[];
    NOT?: Prisma.club_admin_profilesWhereInput | Prisma.club_admin_profilesWhereInput[];
    club_id?: Prisma.UuidFilter<"club_admin_profiles"> | string;
    position_title?: Prisma.StringNullableFilter<"club_admin_profiles"> | string | null;
    clubs?: Prisma.XOR<Prisma.ClubsScalarRelationFilter, Prisma.clubsWhereInput>;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
}, "user_id">;
export type club_admin_profilesOrderByWithAggregationInput = {
    user_id?: Prisma.SortOrder;
    club_id?: Prisma.SortOrder;
    position_title?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.club_admin_profilesCountOrderByAggregateInput;
    _max?: Prisma.club_admin_profilesMaxOrderByAggregateInput;
    _min?: Prisma.club_admin_profilesMinOrderByAggregateInput;
};
export type club_admin_profilesScalarWhereWithAggregatesInput = {
    AND?: Prisma.club_admin_profilesScalarWhereWithAggregatesInput | Prisma.club_admin_profilesScalarWhereWithAggregatesInput[];
    OR?: Prisma.club_admin_profilesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.club_admin_profilesScalarWhereWithAggregatesInput | Prisma.club_admin_profilesScalarWhereWithAggregatesInput[];
    user_id?: Prisma.UuidWithAggregatesFilter<"club_admin_profiles"> | string;
    club_id?: Prisma.UuidWithAggregatesFilter<"club_admin_profiles"> | string;
    position_title?: Prisma.StringNullableWithAggregatesFilter<"club_admin_profiles"> | string | null;
};
export type club_admin_profilesCreateInput = {
    position_title?: string | null;
    clubs: Prisma.clubsCreateNestedOneWithoutClub_admin_profilesInput;
    users: Prisma.usersCreateNestedOneWithoutClub_admin_profilesInput;
};
export type club_admin_profilesUncheckedCreateInput = {
    user_id: string;
    club_id: string;
    position_title?: string | null;
};
export type club_admin_profilesUpdateInput = {
    position_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clubs?: Prisma.clubsUpdateOneRequiredWithoutClub_admin_profilesNestedInput;
    users?: Prisma.usersUpdateOneRequiredWithoutClub_admin_profilesNestedInput;
};
export type club_admin_profilesUncheckedUpdateInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    club_id?: Prisma.StringFieldUpdateOperationsInput | string;
    position_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type club_admin_profilesCreateManyInput = {
    user_id: string;
    club_id: string;
    position_title?: string | null;
};
export type club_admin_profilesUpdateManyMutationInput = {
    position_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type club_admin_profilesUncheckedUpdateManyInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    club_id?: Prisma.StringFieldUpdateOperationsInput | string;
    position_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type club_admin_profilesCountOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    club_id?: Prisma.SortOrder;
    position_title?: Prisma.SortOrder;
};
export type club_admin_profilesMaxOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    club_id?: Prisma.SortOrder;
    position_title?: Prisma.SortOrder;
};
export type club_admin_profilesMinOrderByAggregateInput = {
    user_id?: Prisma.SortOrder;
    club_id?: Prisma.SortOrder;
    position_title?: Prisma.SortOrder;
};
export type Club_admin_profilesListRelationFilter = {
    every?: Prisma.club_admin_profilesWhereInput;
    some?: Prisma.club_admin_profilesWhereInput;
    none?: Prisma.club_admin_profilesWhereInput;
};
export type club_admin_profilesOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type Club_admin_profilesNullableScalarRelationFilter = {
    is?: Prisma.club_admin_profilesWhereInput | null;
    isNot?: Prisma.club_admin_profilesWhereInput | null;
};
export type club_admin_profilesCreateNestedManyWithoutClubsInput = {
    create?: Prisma.XOR<Prisma.club_admin_profilesCreateWithoutClubsInput, Prisma.club_admin_profilesUncheckedCreateWithoutClubsInput> | Prisma.club_admin_profilesCreateWithoutClubsInput[] | Prisma.club_admin_profilesUncheckedCreateWithoutClubsInput[];
    connectOrCreate?: Prisma.club_admin_profilesCreateOrConnectWithoutClubsInput | Prisma.club_admin_profilesCreateOrConnectWithoutClubsInput[];
    createMany?: Prisma.club_admin_profilesCreateManyClubsInputEnvelope;
    connect?: Prisma.club_admin_profilesWhereUniqueInput | Prisma.club_admin_profilesWhereUniqueInput[];
};
export type club_admin_profilesUncheckedCreateNestedManyWithoutClubsInput = {
    create?: Prisma.XOR<Prisma.club_admin_profilesCreateWithoutClubsInput, Prisma.club_admin_profilesUncheckedCreateWithoutClubsInput> | Prisma.club_admin_profilesCreateWithoutClubsInput[] | Prisma.club_admin_profilesUncheckedCreateWithoutClubsInput[];
    connectOrCreate?: Prisma.club_admin_profilesCreateOrConnectWithoutClubsInput | Prisma.club_admin_profilesCreateOrConnectWithoutClubsInput[];
    createMany?: Prisma.club_admin_profilesCreateManyClubsInputEnvelope;
    connect?: Prisma.club_admin_profilesWhereUniqueInput | Prisma.club_admin_profilesWhereUniqueInput[];
};
export type club_admin_profilesUpdateManyWithoutClubsNestedInput = {
    create?: Prisma.XOR<Prisma.club_admin_profilesCreateWithoutClubsInput, Prisma.club_admin_profilesUncheckedCreateWithoutClubsInput> | Prisma.club_admin_profilesCreateWithoutClubsInput[] | Prisma.club_admin_profilesUncheckedCreateWithoutClubsInput[];
    connectOrCreate?: Prisma.club_admin_profilesCreateOrConnectWithoutClubsInput | Prisma.club_admin_profilesCreateOrConnectWithoutClubsInput[];
    upsert?: Prisma.club_admin_profilesUpsertWithWhereUniqueWithoutClubsInput | Prisma.club_admin_profilesUpsertWithWhereUniqueWithoutClubsInput[];
    createMany?: Prisma.club_admin_profilesCreateManyClubsInputEnvelope;
    set?: Prisma.club_admin_profilesWhereUniqueInput | Prisma.club_admin_profilesWhereUniqueInput[];
    disconnect?: Prisma.club_admin_profilesWhereUniqueInput | Prisma.club_admin_profilesWhereUniqueInput[];
    delete?: Prisma.club_admin_profilesWhereUniqueInput | Prisma.club_admin_profilesWhereUniqueInput[];
    connect?: Prisma.club_admin_profilesWhereUniqueInput | Prisma.club_admin_profilesWhereUniqueInput[];
    update?: Prisma.club_admin_profilesUpdateWithWhereUniqueWithoutClubsInput | Prisma.club_admin_profilesUpdateWithWhereUniqueWithoutClubsInput[];
    updateMany?: Prisma.club_admin_profilesUpdateManyWithWhereWithoutClubsInput | Prisma.club_admin_profilesUpdateManyWithWhereWithoutClubsInput[];
    deleteMany?: Prisma.club_admin_profilesScalarWhereInput | Prisma.club_admin_profilesScalarWhereInput[];
};
export type club_admin_profilesUncheckedUpdateManyWithoutClubsNestedInput = {
    create?: Prisma.XOR<Prisma.club_admin_profilesCreateWithoutClubsInput, Prisma.club_admin_profilesUncheckedCreateWithoutClubsInput> | Prisma.club_admin_profilesCreateWithoutClubsInput[] | Prisma.club_admin_profilesUncheckedCreateWithoutClubsInput[];
    connectOrCreate?: Prisma.club_admin_profilesCreateOrConnectWithoutClubsInput | Prisma.club_admin_profilesCreateOrConnectWithoutClubsInput[];
    upsert?: Prisma.club_admin_profilesUpsertWithWhereUniqueWithoutClubsInput | Prisma.club_admin_profilesUpsertWithWhereUniqueWithoutClubsInput[];
    createMany?: Prisma.club_admin_profilesCreateManyClubsInputEnvelope;
    set?: Prisma.club_admin_profilesWhereUniqueInput | Prisma.club_admin_profilesWhereUniqueInput[];
    disconnect?: Prisma.club_admin_profilesWhereUniqueInput | Prisma.club_admin_profilesWhereUniqueInput[];
    delete?: Prisma.club_admin_profilesWhereUniqueInput | Prisma.club_admin_profilesWhereUniqueInput[];
    connect?: Prisma.club_admin_profilesWhereUniqueInput | Prisma.club_admin_profilesWhereUniqueInput[];
    update?: Prisma.club_admin_profilesUpdateWithWhereUniqueWithoutClubsInput | Prisma.club_admin_profilesUpdateWithWhereUniqueWithoutClubsInput[];
    updateMany?: Prisma.club_admin_profilesUpdateManyWithWhereWithoutClubsInput | Prisma.club_admin_profilesUpdateManyWithWhereWithoutClubsInput[];
    deleteMany?: Prisma.club_admin_profilesScalarWhereInput | Prisma.club_admin_profilesScalarWhereInput[];
};
export type club_admin_profilesCreateNestedOneWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.club_admin_profilesCreateWithoutUsersInput, Prisma.club_admin_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.club_admin_profilesCreateOrConnectWithoutUsersInput;
    connect?: Prisma.club_admin_profilesWhereUniqueInput;
};
export type club_admin_profilesUncheckedCreateNestedOneWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.club_admin_profilesCreateWithoutUsersInput, Prisma.club_admin_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.club_admin_profilesCreateOrConnectWithoutUsersInput;
    connect?: Prisma.club_admin_profilesWhereUniqueInput;
};
export type club_admin_profilesUpdateOneWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.club_admin_profilesCreateWithoutUsersInput, Prisma.club_admin_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.club_admin_profilesCreateOrConnectWithoutUsersInput;
    upsert?: Prisma.club_admin_profilesUpsertWithoutUsersInput;
    disconnect?: Prisma.club_admin_profilesWhereInput | boolean;
    delete?: Prisma.club_admin_profilesWhereInput | boolean;
    connect?: Prisma.club_admin_profilesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.club_admin_profilesUpdateToOneWithWhereWithoutUsersInput, Prisma.club_admin_profilesUpdateWithoutUsersInput>, Prisma.club_admin_profilesUncheckedUpdateWithoutUsersInput>;
};
export type club_admin_profilesUncheckedUpdateOneWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.club_admin_profilesCreateWithoutUsersInput, Prisma.club_admin_profilesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.club_admin_profilesCreateOrConnectWithoutUsersInput;
    upsert?: Prisma.club_admin_profilesUpsertWithoutUsersInput;
    disconnect?: Prisma.club_admin_profilesWhereInput | boolean;
    delete?: Prisma.club_admin_profilesWhereInput | boolean;
    connect?: Prisma.club_admin_profilesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.club_admin_profilesUpdateToOneWithWhereWithoutUsersInput, Prisma.club_admin_profilesUpdateWithoutUsersInput>, Prisma.club_admin_profilesUncheckedUpdateWithoutUsersInput>;
};
export type club_admin_profilesCreateWithoutClubsInput = {
    position_title?: string | null;
    users: Prisma.usersCreateNestedOneWithoutClub_admin_profilesInput;
};
export type club_admin_profilesUncheckedCreateWithoutClubsInput = {
    user_id: string;
    position_title?: string | null;
};
export type club_admin_profilesCreateOrConnectWithoutClubsInput = {
    where: Prisma.club_admin_profilesWhereUniqueInput;
    create: Prisma.XOR<Prisma.club_admin_profilesCreateWithoutClubsInput, Prisma.club_admin_profilesUncheckedCreateWithoutClubsInput>;
};
export type club_admin_profilesCreateManyClubsInputEnvelope = {
    data: Prisma.club_admin_profilesCreateManyClubsInput | Prisma.club_admin_profilesCreateManyClubsInput[];
    skipDuplicates?: boolean;
};
export type club_admin_profilesUpsertWithWhereUniqueWithoutClubsInput = {
    where: Prisma.club_admin_profilesWhereUniqueInput;
    update: Prisma.XOR<Prisma.club_admin_profilesUpdateWithoutClubsInput, Prisma.club_admin_profilesUncheckedUpdateWithoutClubsInput>;
    create: Prisma.XOR<Prisma.club_admin_profilesCreateWithoutClubsInput, Prisma.club_admin_profilesUncheckedCreateWithoutClubsInput>;
};
export type club_admin_profilesUpdateWithWhereUniqueWithoutClubsInput = {
    where: Prisma.club_admin_profilesWhereUniqueInput;
    data: Prisma.XOR<Prisma.club_admin_profilesUpdateWithoutClubsInput, Prisma.club_admin_profilesUncheckedUpdateWithoutClubsInput>;
};
export type club_admin_profilesUpdateManyWithWhereWithoutClubsInput = {
    where: Prisma.club_admin_profilesScalarWhereInput;
    data: Prisma.XOR<Prisma.club_admin_profilesUpdateManyMutationInput, Prisma.club_admin_profilesUncheckedUpdateManyWithoutClubsInput>;
};
export type club_admin_profilesScalarWhereInput = {
    AND?: Prisma.club_admin_profilesScalarWhereInput | Prisma.club_admin_profilesScalarWhereInput[];
    OR?: Prisma.club_admin_profilesScalarWhereInput[];
    NOT?: Prisma.club_admin_profilesScalarWhereInput | Prisma.club_admin_profilesScalarWhereInput[];
    user_id?: Prisma.UuidFilter<"club_admin_profiles"> | string;
    club_id?: Prisma.UuidFilter<"club_admin_profiles"> | string;
    position_title?: Prisma.StringNullableFilter<"club_admin_profiles"> | string | null;
};
export type club_admin_profilesCreateWithoutUsersInput = {
    position_title?: string | null;
    clubs: Prisma.clubsCreateNestedOneWithoutClub_admin_profilesInput;
};
export type club_admin_profilesUncheckedCreateWithoutUsersInput = {
    club_id: string;
    position_title?: string | null;
};
export type club_admin_profilesCreateOrConnectWithoutUsersInput = {
    where: Prisma.club_admin_profilesWhereUniqueInput;
    create: Prisma.XOR<Prisma.club_admin_profilesCreateWithoutUsersInput, Prisma.club_admin_profilesUncheckedCreateWithoutUsersInput>;
};
export type club_admin_profilesUpsertWithoutUsersInput = {
    update: Prisma.XOR<Prisma.club_admin_profilesUpdateWithoutUsersInput, Prisma.club_admin_profilesUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.club_admin_profilesCreateWithoutUsersInput, Prisma.club_admin_profilesUncheckedCreateWithoutUsersInput>;
    where?: Prisma.club_admin_profilesWhereInput;
};
export type club_admin_profilesUpdateToOneWithWhereWithoutUsersInput = {
    where?: Prisma.club_admin_profilesWhereInput;
    data: Prisma.XOR<Prisma.club_admin_profilesUpdateWithoutUsersInput, Prisma.club_admin_profilesUncheckedUpdateWithoutUsersInput>;
};
export type club_admin_profilesUpdateWithoutUsersInput = {
    position_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    clubs?: Prisma.clubsUpdateOneRequiredWithoutClub_admin_profilesNestedInput;
};
export type club_admin_profilesUncheckedUpdateWithoutUsersInput = {
    club_id?: Prisma.StringFieldUpdateOperationsInput | string;
    position_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type club_admin_profilesCreateManyClubsInput = {
    user_id: string;
    position_title?: string | null;
};
export type club_admin_profilesUpdateWithoutClubsInput = {
    position_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    users?: Prisma.usersUpdateOneRequiredWithoutClub_admin_profilesNestedInput;
};
export type club_admin_profilesUncheckedUpdateWithoutClubsInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    position_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type club_admin_profilesUncheckedUpdateManyWithoutClubsInput = {
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    position_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type club_admin_profilesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    club_id?: boolean;
    position_title?: boolean;
    clubs?: boolean | Prisma.clubsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["club_admin_profiles"]>;
export type club_admin_profilesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    club_id?: boolean;
    position_title?: boolean;
    clubs?: boolean | Prisma.clubsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["club_admin_profiles"]>;
export type club_admin_profilesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    user_id?: boolean;
    club_id?: boolean;
    position_title?: boolean;
    clubs?: boolean | Prisma.clubsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["club_admin_profiles"]>;
export type club_admin_profilesSelectScalar = {
    user_id?: boolean;
    club_id?: boolean;
    position_title?: boolean;
};
export type club_admin_profilesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"user_id" | "club_id" | "position_title", ExtArgs["result"]["club_admin_profiles"]>;
export type club_admin_profilesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    clubs?: boolean | Prisma.clubsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type club_admin_profilesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    clubs?: boolean | Prisma.clubsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type club_admin_profilesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    clubs?: boolean | Prisma.clubsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type $club_admin_profilesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "club_admin_profiles";
    objects: {
        clubs: Prisma.$clubsPayload<ExtArgs>;
        users: Prisma.$usersPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        user_id: string;
        club_id: string;
        position_title: string | null;
    }, ExtArgs["result"]["club_admin_profiles"]>;
    composites: {};
};
export type club_admin_profilesGetPayload<S extends boolean | null | undefined | club_admin_profilesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$club_admin_profilesPayload, S>;
export type club_admin_profilesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<club_admin_profilesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Club_admin_profilesCountAggregateInputType | true;
};
export interface club_admin_profilesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['club_admin_profiles'];
        meta: {
            name: 'club_admin_profiles';
        };
    };
    findUnique<T extends club_admin_profilesFindUniqueArgs>(args: Prisma.SelectSubset<T, club_admin_profilesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__club_admin_profilesClient<runtime.Types.Result.GetResult<Prisma.$club_admin_profilesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends club_admin_profilesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, club_admin_profilesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__club_admin_profilesClient<runtime.Types.Result.GetResult<Prisma.$club_admin_profilesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends club_admin_profilesFindFirstArgs>(args?: Prisma.SelectSubset<T, club_admin_profilesFindFirstArgs<ExtArgs>>): Prisma.Prisma__club_admin_profilesClient<runtime.Types.Result.GetResult<Prisma.$club_admin_profilesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends club_admin_profilesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, club_admin_profilesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__club_admin_profilesClient<runtime.Types.Result.GetResult<Prisma.$club_admin_profilesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends club_admin_profilesFindManyArgs>(args?: Prisma.SelectSubset<T, club_admin_profilesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$club_admin_profilesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends club_admin_profilesCreateArgs>(args: Prisma.SelectSubset<T, club_admin_profilesCreateArgs<ExtArgs>>): Prisma.Prisma__club_admin_profilesClient<runtime.Types.Result.GetResult<Prisma.$club_admin_profilesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends club_admin_profilesCreateManyArgs>(args?: Prisma.SelectSubset<T, club_admin_profilesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends club_admin_profilesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, club_admin_profilesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$club_admin_profilesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends club_admin_profilesDeleteArgs>(args: Prisma.SelectSubset<T, club_admin_profilesDeleteArgs<ExtArgs>>): Prisma.Prisma__club_admin_profilesClient<runtime.Types.Result.GetResult<Prisma.$club_admin_profilesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends club_admin_profilesUpdateArgs>(args: Prisma.SelectSubset<T, club_admin_profilesUpdateArgs<ExtArgs>>): Prisma.Prisma__club_admin_profilesClient<runtime.Types.Result.GetResult<Prisma.$club_admin_profilesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends club_admin_profilesDeleteManyArgs>(args?: Prisma.SelectSubset<T, club_admin_profilesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends club_admin_profilesUpdateManyArgs>(args: Prisma.SelectSubset<T, club_admin_profilesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends club_admin_profilesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, club_admin_profilesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$club_admin_profilesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends club_admin_profilesUpsertArgs>(args: Prisma.SelectSubset<T, club_admin_profilesUpsertArgs<ExtArgs>>): Prisma.Prisma__club_admin_profilesClient<runtime.Types.Result.GetResult<Prisma.$club_admin_profilesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends club_admin_profilesCountArgs>(args?: Prisma.Subset<T, club_admin_profilesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Club_admin_profilesCountAggregateOutputType> : number>;
    aggregate<T extends Club_admin_profilesAggregateArgs>(args: Prisma.Subset<T, Club_admin_profilesAggregateArgs>): Prisma.PrismaPromise<GetClub_admin_profilesAggregateType<T>>;
    groupBy<T extends club_admin_profilesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: club_admin_profilesGroupByArgs['orderBy'];
    } : {
        orderBy?: club_admin_profilesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, club_admin_profilesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetClub_admin_profilesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: club_admin_profilesFieldRefs;
}
export interface Prisma__club_admin_profilesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    clubs<T extends Prisma.clubsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.clubsDefaultArgs<ExtArgs>>): Prisma.Prisma__clubsClient<runtime.Types.Result.GetResult<Prisma.$clubsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    users<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface club_admin_profilesFieldRefs {
    readonly user_id: Prisma.FieldRef<"club_admin_profiles", 'String'>;
    readonly club_id: Prisma.FieldRef<"club_admin_profiles", 'String'>;
    readonly position_title: Prisma.FieldRef<"club_admin_profiles", 'String'>;
}
export type club_admin_profilesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_admin_profilesSelect<ExtArgs> | null;
    omit?: Prisma.club_admin_profilesOmit<ExtArgs> | null;
    include?: Prisma.club_admin_profilesInclude<ExtArgs> | null;
    where: Prisma.club_admin_profilesWhereUniqueInput;
};
export type club_admin_profilesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_admin_profilesSelect<ExtArgs> | null;
    omit?: Prisma.club_admin_profilesOmit<ExtArgs> | null;
    include?: Prisma.club_admin_profilesInclude<ExtArgs> | null;
    where: Prisma.club_admin_profilesWhereUniqueInput;
};
export type club_admin_profilesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_admin_profilesSelect<ExtArgs> | null;
    omit?: Prisma.club_admin_profilesOmit<ExtArgs> | null;
    include?: Prisma.club_admin_profilesInclude<ExtArgs> | null;
    where?: Prisma.club_admin_profilesWhereInput;
    orderBy?: Prisma.club_admin_profilesOrderByWithRelationInput | Prisma.club_admin_profilesOrderByWithRelationInput[];
    cursor?: Prisma.club_admin_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Club_admin_profilesScalarFieldEnum | Prisma.Club_admin_profilesScalarFieldEnum[];
};
export type club_admin_profilesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_admin_profilesSelect<ExtArgs> | null;
    omit?: Prisma.club_admin_profilesOmit<ExtArgs> | null;
    include?: Prisma.club_admin_profilesInclude<ExtArgs> | null;
    where?: Prisma.club_admin_profilesWhereInput;
    orderBy?: Prisma.club_admin_profilesOrderByWithRelationInput | Prisma.club_admin_profilesOrderByWithRelationInput[];
    cursor?: Prisma.club_admin_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Club_admin_profilesScalarFieldEnum | Prisma.Club_admin_profilesScalarFieldEnum[];
};
export type club_admin_profilesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_admin_profilesSelect<ExtArgs> | null;
    omit?: Prisma.club_admin_profilesOmit<ExtArgs> | null;
    include?: Prisma.club_admin_profilesInclude<ExtArgs> | null;
    where?: Prisma.club_admin_profilesWhereInput;
    orderBy?: Prisma.club_admin_profilesOrderByWithRelationInput | Prisma.club_admin_profilesOrderByWithRelationInput[];
    cursor?: Prisma.club_admin_profilesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Club_admin_profilesScalarFieldEnum | Prisma.Club_admin_profilesScalarFieldEnum[];
};
export type club_admin_profilesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_admin_profilesSelect<ExtArgs> | null;
    omit?: Prisma.club_admin_profilesOmit<ExtArgs> | null;
    include?: Prisma.club_admin_profilesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.club_admin_profilesCreateInput, Prisma.club_admin_profilesUncheckedCreateInput>;
};
export type club_admin_profilesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.club_admin_profilesCreateManyInput | Prisma.club_admin_profilesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type club_admin_profilesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_admin_profilesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.club_admin_profilesOmit<ExtArgs> | null;
    data: Prisma.club_admin_profilesCreateManyInput | Prisma.club_admin_profilesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.club_admin_profilesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type club_admin_profilesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_admin_profilesSelect<ExtArgs> | null;
    omit?: Prisma.club_admin_profilesOmit<ExtArgs> | null;
    include?: Prisma.club_admin_profilesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.club_admin_profilesUpdateInput, Prisma.club_admin_profilesUncheckedUpdateInput>;
    where: Prisma.club_admin_profilesWhereUniqueInput;
};
export type club_admin_profilesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.club_admin_profilesUpdateManyMutationInput, Prisma.club_admin_profilesUncheckedUpdateManyInput>;
    where?: Prisma.club_admin_profilesWhereInput;
    limit?: number;
};
export type club_admin_profilesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_admin_profilesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.club_admin_profilesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.club_admin_profilesUpdateManyMutationInput, Prisma.club_admin_profilesUncheckedUpdateManyInput>;
    where?: Prisma.club_admin_profilesWhereInput;
    limit?: number;
    include?: Prisma.club_admin_profilesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type club_admin_profilesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_admin_profilesSelect<ExtArgs> | null;
    omit?: Prisma.club_admin_profilesOmit<ExtArgs> | null;
    include?: Prisma.club_admin_profilesInclude<ExtArgs> | null;
    where: Prisma.club_admin_profilesWhereUniqueInput;
    create: Prisma.XOR<Prisma.club_admin_profilesCreateInput, Prisma.club_admin_profilesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.club_admin_profilesUpdateInput, Prisma.club_admin_profilesUncheckedUpdateInput>;
};
export type club_admin_profilesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_admin_profilesSelect<ExtArgs> | null;
    omit?: Prisma.club_admin_profilesOmit<ExtArgs> | null;
    include?: Prisma.club_admin_profilesInclude<ExtArgs> | null;
    where: Prisma.club_admin_profilesWhereUniqueInput;
};
export type club_admin_profilesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.club_admin_profilesWhereInput;
    limit?: number;
};
export type club_admin_profilesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_admin_profilesSelect<ExtArgs> | null;
    omit?: Prisma.club_admin_profilesOmit<ExtArgs> | null;
    include?: Prisma.club_admin_profilesInclude<ExtArgs> | null;
};
