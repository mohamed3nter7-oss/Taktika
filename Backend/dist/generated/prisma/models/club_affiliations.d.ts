import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type club_affiliationsModel = runtime.Types.Result.DefaultSelection<Prisma.$club_affiliationsPayload>;
export type AggregateClub_affiliations = {
    _count: Club_affiliationsCountAggregateOutputType | null;
    _min: Club_affiliationsMinAggregateOutputType | null;
    _max: Club_affiliationsMaxAggregateOutputType | null;
};
export type Club_affiliationsMinAggregateOutputType = {
    id: string | null;
    user_id: string | null;
    club_id: string | null;
    role_title: string | null;
    start_date: Date | null;
    end_date: Date | null;
};
export type Club_affiliationsMaxAggregateOutputType = {
    id: string | null;
    user_id: string | null;
    club_id: string | null;
    role_title: string | null;
    start_date: Date | null;
    end_date: Date | null;
};
export type Club_affiliationsCountAggregateOutputType = {
    id: number;
    user_id: number;
    club_id: number;
    role_title: number;
    start_date: number;
    end_date: number;
    _all: number;
};
export type Club_affiliationsMinAggregateInputType = {
    id?: true;
    user_id?: true;
    club_id?: true;
    role_title?: true;
    start_date?: true;
    end_date?: true;
};
export type Club_affiliationsMaxAggregateInputType = {
    id?: true;
    user_id?: true;
    club_id?: true;
    role_title?: true;
    start_date?: true;
    end_date?: true;
};
export type Club_affiliationsCountAggregateInputType = {
    id?: true;
    user_id?: true;
    club_id?: true;
    role_title?: true;
    start_date?: true;
    end_date?: true;
    _all?: true;
};
export type Club_affiliationsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.club_affiliationsWhereInput;
    orderBy?: Prisma.club_affiliationsOrderByWithRelationInput | Prisma.club_affiliationsOrderByWithRelationInput[];
    cursor?: Prisma.club_affiliationsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | Club_affiliationsCountAggregateInputType;
    _min?: Club_affiliationsMinAggregateInputType;
    _max?: Club_affiliationsMaxAggregateInputType;
};
export type GetClub_affiliationsAggregateType<T extends Club_affiliationsAggregateArgs> = {
    [P in keyof T & keyof AggregateClub_affiliations]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateClub_affiliations[P]> : Prisma.GetScalarType<T[P], AggregateClub_affiliations[P]>;
};
export type club_affiliationsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.club_affiliationsWhereInput;
    orderBy?: Prisma.club_affiliationsOrderByWithAggregationInput | Prisma.club_affiliationsOrderByWithAggregationInput[];
    by: Prisma.Club_affiliationsScalarFieldEnum[] | Prisma.Club_affiliationsScalarFieldEnum;
    having?: Prisma.club_affiliationsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: Club_affiliationsCountAggregateInputType | true;
    _min?: Club_affiliationsMinAggregateInputType;
    _max?: Club_affiliationsMaxAggregateInputType;
};
export type Club_affiliationsGroupByOutputType = {
    id: string;
    user_id: string;
    club_id: string;
    role_title: string | null;
    start_date: Date;
    end_date: Date | null;
    _count: Club_affiliationsCountAggregateOutputType | null;
    _min: Club_affiliationsMinAggregateOutputType | null;
    _max: Club_affiliationsMaxAggregateOutputType | null;
};
export type GetClub_affiliationsGroupByPayload<T extends club_affiliationsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<Club_affiliationsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof Club_affiliationsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], Club_affiliationsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], Club_affiliationsGroupByOutputType[P]>;
}>>;
export type club_affiliationsWhereInput = {
    AND?: Prisma.club_affiliationsWhereInput | Prisma.club_affiliationsWhereInput[];
    OR?: Prisma.club_affiliationsWhereInput[];
    NOT?: Prisma.club_affiliationsWhereInput | Prisma.club_affiliationsWhereInput[];
    id?: Prisma.UuidFilter<"club_affiliations"> | string;
    user_id?: Prisma.UuidFilter<"club_affiliations"> | string;
    club_id?: Prisma.UuidFilter<"club_affiliations"> | string;
    role_title?: Prisma.StringNullableFilter<"club_affiliations"> | string | null;
    start_date?: Prisma.DateTimeFilter<"club_affiliations"> | Date | string;
    end_date?: Prisma.DateTimeNullableFilter<"club_affiliations"> | Date | string | null;
    clubs?: Prisma.XOR<Prisma.ClubsScalarRelationFilter, Prisma.clubsWhereInput>;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
};
export type club_affiliationsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    club_id?: Prisma.SortOrder;
    role_title?: Prisma.SortOrderInput | Prisma.SortOrder;
    start_date?: Prisma.SortOrder;
    end_date?: Prisma.SortOrderInput | Prisma.SortOrder;
    clubs?: Prisma.clubsOrderByWithRelationInput;
    users?: Prisma.usersOrderByWithRelationInput;
};
export type club_affiliationsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.club_affiliationsWhereInput | Prisma.club_affiliationsWhereInput[];
    OR?: Prisma.club_affiliationsWhereInput[];
    NOT?: Prisma.club_affiliationsWhereInput | Prisma.club_affiliationsWhereInput[];
    user_id?: Prisma.UuidFilter<"club_affiliations"> | string;
    club_id?: Prisma.UuidFilter<"club_affiliations"> | string;
    role_title?: Prisma.StringNullableFilter<"club_affiliations"> | string | null;
    start_date?: Prisma.DateTimeFilter<"club_affiliations"> | Date | string;
    end_date?: Prisma.DateTimeNullableFilter<"club_affiliations"> | Date | string | null;
    clubs?: Prisma.XOR<Prisma.ClubsScalarRelationFilter, Prisma.clubsWhereInput>;
    users?: Prisma.XOR<Prisma.UsersScalarRelationFilter, Prisma.usersWhereInput>;
}, "id">;
export type club_affiliationsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    club_id?: Prisma.SortOrder;
    role_title?: Prisma.SortOrderInput | Prisma.SortOrder;
    start_date?: Prisma.SortOrder;
    end_date?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.club_affiliationsCountOrderByAggregateInput;
    _max?: Prisma.club_affiliationsMaxOrderByAggregateInput;
    _min?: Prisma.club_affiliationsMinOrderByAggregateInput;
};
export type club_affiliationsScalarWhereWithAggregatesInput = {
    AND?: Prisma.club_affiliationsScalarWhereWithAggregatesInput | Prisma.club_affiliationsScalarWhereWithAggregatesInput[];
    OR?: Prisma.club_affiliationsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.club_affiliationsScalarWhereWithAggregatesInput | Prisma.club_affiliationsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"club_affiliations"> | string;
    user_id?: Prisma.UuidWithAggregatesFilter<"club_affiliations"> | string;
    club_id?: Prisma.UuidWithAggregatesFilter<"club_affiliations"> | string;
    role_title?: Prisma.StringNullableWithAggregatesFilter<"club_affiliations"> | string | null;
    start_date?: Prisma.DateTimeWithAggregatesFilter<"club_affiliations"> | Date | string;
    end_date?: Prisma.DateTimeNullableWithAggregatesFilter<"club_affiliations"> | Date | string | null;
};
export type club_affiliationsCreateInput = {
    id?: string;
    role_title?: string | null;
    start_date: Date | string;
    end_date?: Date | string | null;
    clubs: Prisma.clubsCreateNestedOneWithoutClub_affiliationsInput;
    users: Prisma.usersCreateNestedOneWithoutClub_affiliationsInput;
};
export type club_affiliationsUncheckedCreateInput = {
    id?: string;
    user_id: string;
    club_id: string;
    role_title?: string | null;
    start_date: Date | string;
    end_date?: Date | string | null;
};
export type club_affiliationsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    clubs?: Prisma.clubsUpdateOneRequiredWithoutClub_affiliationsNestedInput;
    users?: Prisma.usersUpdateOneRequiredWithoutClub_affiliationsNestedInput;
};
export type club_affiliationsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    club_id?: Prisma.StringFieldUpdateOperationsInput | string;
    role_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type club_affiliationsCreateManyInput = {
    id?: string;
    user_id: string;
    club_id: string;
    role_title?: string | null;
    start_date: Date | string;
    end_date?: Date | string | null;
};
export type club_affiliationsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type club_affiliationsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    club_id?: Prisma.StringFieldUpdateOperationsInput | string;
    role_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type club_affiliationsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    club_id?: Prisma.SortOrder;
    role_title?: Prisma.SortOrder;
    start_date?: Prisma.SortOrder;
    end_date?: Prisma.SortOrder;
};
export type club_affiliationsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    club_id?: Prisma.SortOrder;
    role_title?: Prisma.SortOrder;
    start_date?: Prisma.SortOrder;
    end_date?: Prisma.SortOrder;
};
export type club_affiliationsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    user_id?: Prisma.SortOrder;
    club_id?: Prisma.SortOrder;
    role_title?: Prisma.SortOrder;
    start_date?: Prisma.SortOrder;
    end_date?: Prisma.SortOrder;
};
export type Club_affiliationsListRelationFilter = {
    every?: Prisma.club_affiliationsWhereInput;
    some?: Prisma.club_affiliationsWhereInput;
    none?: Prisma.club_affiliationsWhereInput;
};
export type club_affiliationsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type club_affiliationsCreateNestedManyWithoutClubsInput = {
    create?: Prisma.XOR<Prisma.club_affiliationsCreateWithoutClubsInput, Prisma.club_affiliationsUncheckedCreateWithoutClubsInput> | Prisma.club_affiliationsCreateWithoutClubsInput[] | Prisma.club_affiliationsUncheckedCreateWithoutClubsInput[];
    connectOrCreate?: Prisma.club_affiliationsCreateOrConnectWithoutClubsInput | Prisma.club_affiliationsCreateOrConnectWithoutClubsInput[];
    createMany?: Prisma.club_affiliationsCreateManyClubsInputEnvelope;
    connect?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
};
export type club_affiliationsUncheckedCreateNestedManyWithoutClubsInput = {
    create?: Prisma.XOR<Prisma.club_affiliationsCreateWithoutClubsInput, Prisma.club_affiliationsUncheckedCreateWithoutClubsInput> | Prisma.club_affiliationsCreateWithoutClubsInput[] | Prisma.club_affiliationsUncheckedCreateWithoutClubsInput[];
    connectOrCreate?: Prisma.club_affiliationsCreateOrConnectWithoutClubsInput | Prisma.club_affiliationsCreateOrConnectWithoutClubsInput[];
    createMany?: Prisma.club_affiliationsCreateManyClubsInputEnvelope;
    connect?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
};
export type club_affiliationsUpdateManyWithoutClubsNestedInput = {
    create?: Prisma.XOR<Prisma.club_affiliationsCreateWithoutClubsInput, Prisma.club_affiliationsUncheckedCreateWithoutClubsInput> | Prisma.club_affiliationsCreateWithoutClubsInput[] | Prisma.club_affiliationsUncheckedCreateWithoutClubsInput[];
    connectOrCreate?: Prisma.club_affiliationsCreateOrConnectWithoutClubsInput | Prisma.club_affiliationsCreateOrConnectWithoutClubsInput[];
    upsert?: Prisma.club_affiliationsUpsertWithWhereUniqueWithoutClubsInput | Prisma.club_affiliationsUpsertWithWhereUniqueWithoutClubsInput[];
    createMany?: Prisma.club_affiliationsCreateManyClubsInputEnvelope;
    set?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
    disconnect?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
    delete?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
    connect?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
    update?: Prisma.club_affiliationsUpdateWithWhereUniqueWithoutClubsInput | Prisma.club_affiliationsUpdateWithWhereUniqueWithoutClubsInput[];
    updateMany?: Prisma.club_affiliationsUpdateManyWithWhereWithoutClubsInput | Prisma.club_affiliationsUpdateManyWithWhereWithoutClubsInput[];
    deleteMany?: Prisma.club_affiliationsScalarWhereInput | Prisma.club_affiliationsScalarWhereInput[];
};
export type club_affiliationsUncheckedUpdateManyWithoutClubsNestedInput = {
    create?: Prisma.XOR<Prisma.club_affiliationsCreateWithoutClubsInput, Prisma.club_affiliationsUncheckedCreateWithoutClubsInput> | Prisma.club_affiliationsCreateWithoutClubsInput[] | Prisma.club_affiliationsUncheckedCreateWithoutClubsInput[];
    connectOrCreate?: Prisma.club_affiliationsCreateOrConnectWithoutClubsInput | Prisma.club_affiliationsCreateOrConnectWithoutClubsInput[];
    upsert?: Prisma.club_affiliationsUpsertWithWhereUniqueWithoutClubsInput | Prisma.club_affiliationsUpsertWithWhereUniqueWithoutClubsInput[];
    createMany?: Prisma.club_affiliationsCreateManyClubsInputEnvelope;
    set?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
    disconnect?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
    delete?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
    connect?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
    update?: Prisma.club_affiliationsUpdateWithWhereUniqueWithoutClubsInput | Prisma.club_affiliationsUpdateWithWhereUniqueWithoutClubsInput[];
    updateMany?: Prisma.club_affiliationsUpdateManyWithWhereWithoutClubsInput | Prisma.club_affiliationsUpdateManyWithWhereWithoutClubsInput[];
    deleteMany?: Prisma.club_affiliationsScalarWhereInput | Prisma.club_affiliationsScalarWhereInput[];
};
export type club_affiliationsCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.club_affiliationsCreateWithoutUsersInput, Prisma.club_affiliationsUncheckedCreateWithoutUsersInput> | Prisma.club_affiliationsCreateWithoutUsersInput[] | Prisma.club_affiliationsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.club_affiliationsCreateOrConnectWithoutUsersInput | Prisma.club_affiliationsCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.club_affiliationsCreateManyUsersInputEnvelope;
    connect?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
};
export type club_affiliationsUncheckedCreateNestedManyWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.club_affiliationsCreateWithoutUsersInput, Prisma.club_affiliationsUncheckedCreateWithoutUsersInput> | Prisma.club_affiliationsCreateWithoutUsersInput[] | Prisma.club_affiliationsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.club_affiliationsCreateOrConnectWithoutUsersInput | Prisma.club_affiliationsCreateOrConnectWithoutUsersInput[];
    createMany?: Prisma.club_affiliationsCreateManyUsersInputEnvelope;
    connect?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
};
export type club_affiliationsUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.club_affiliationsCreateWithoutUsersInput, Prisma.club_affiliationsUncheckedCreateWithoutUsersInput> | Prisma.club_affiliationsCreateWithoutUsersInput[] | Prisma.club_affiliationsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.club_affiliationsCreateOrConnectWithoutUsersInput | Prisma.club_affiliationsCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.club_affiliationsUpsertWithWhereUniqueWithoutUsersInput | Prisma.club_affiliationsUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.club_affiliationsCreateManyUsersInputEnvelope;
    set?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
    disconnect?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
    delete?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
    connect?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
    update?: Prisma.club_affiliationsUpdateWithWhereUniqueWithoutUsersInput | Prisma.club_affiliationsUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.club_affiliationsUpdateManyWithWhereWithoutUsersInput | Prisma.club_affiliationsUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.club_affiliationsScalarWhereInput | Prisma.club_affiliationsScalarWhereInput[];
};
export type club_affiliationsUncheckedUpdateManyWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.club_affiliationsCreateWithoutUsersInput, Prisma.club_affiliationsUncheckedCreateWithoutUsersInput> | Prisma.club_affiliationsCreateWithoutUsersInput[] | Prisma.club_affiliationsUncheckedCreateWithoutUsersInput[];
    connectOrCreate?: Prisma.club_affiliationsCreateOrConnectWithoutUsersInput | Prisma.club_affiliationsCreateOrConnectWithoutUsersInput[];
    upsert?: Prisma.club_affiliationsUpsertWithWhereUniqueWithoutUsersInput | Prisma.club_affiliationsUpsertWithWhereUniqueWithoutUsersInput[];
    createMany?: Prisma.club_affiliationsCreateManyUsersInputEnvelope;
    set?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
    disconnect?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
    delete?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
    connect?: Prisma.club_affiliationsWhereUniqueInput | Prisma.club_affiliationsWhereUniqueInput[];
    update?: Prisma.club_affiliationsUpdateWithWhereUniqueWithoutUsersInput | Prisma.club_affiliationsUpdateWithWhereUniqueWithoutUsersInput[];
    updateMany?: Prisma.club_affiliationsUpdateManyWithWhereWithoutUsersInput | Prisma.club_affiliationsUpdateManyWithWhereWithoutUsersInput[];
    deleteMany?: Prisma.club_affiliationsScalarWhereInput | Prisma.club_affiliationsScalarWhereInput[];
};
export type club_affiliationsCreateWithoutClubsInput = {
    id?: string;
    role_title?: string | null;
    start_date: Date | string;
    end_date?: Date | string | null;
    users: Prisma.usersCreateNestedOneWithoutClub_affiliationsInput;
};
export type club_affiliationsUncheckedCreateWithoutClubsInput = {
    id?: string;
    user_id: string;
    role_title?: string | null;
    start_date: Date | string;
    end_date?: Date | string | null;
};
export type club_affiliationsCreateOrConnectWithoutClubsInput = {
    where: Prisma.club_affiliationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.club_affiliationsCreateWithoutClubsInput, Prisma.club_affiliationsUncheckedCreateWithoutClubsInput>;
};
export type club_affiliationsCreateManyClubsInputEnvelope = {
    data: Prisma.club_affiliationsCreateManyClubsInput | Prisma.club_affiliationsCreateManyClubsInput[];
    skipDuplicates?: boolean;
};
export type club_affiliationsUpsertWithWhereUniqueWithoutClubsInput = {
    where: Prisma.club_affiliationsWhereUniqueInput;
    update: Prisma.XOR<Prisma.club_affiliationsUpdateWithoutClubsInput, Prisma.club_affiliationsUncheckedUpdateWithoutClubsInput>;
    create: Prisma.XOR<Prisma.club_affiliationsCreateWithoutClubsInput, Prisma.club_affiliationsUncheckedCreateWithoutClubsInput>;
};
export type club_affiliationsUpdateWithWhereUniqueWithoutClubsInput = {
    where: Prisma.club_affiliationsWhereUniqueInput;
    data: Prisma.XOR<Prisma.club_affiliationsUpdateWithoutClubsInput, Prisma.club_affiliationsUncheckedUpdateWithoutClubsInput>;
};
export type club_affiliationsUpdateManyWithWhereWithoutClubsInput = {
    where: Prisma.club_affiliationsScalarWhereInput;
    data: Prisma.XOR<Prisma.club_affiliationsUpdateManyMutationInput, Prisma.club_affiliationsUncheckedUpdateManyWithoutClubsInput>;
};
export type club_affiliationsScalarWhereInput = {
    AND?: Prisma.club_affiliationsScalarWhereInput | Prisma.club_affiliationsScalarWhereInput[];
    OR?: Prisma.club_affiliationsScalarWhereInput[];
    NOT?: Prisma.club_affiliationsScalarWhereInput | Prisma.club_affiliationsScalarWhereInput[];
    id?: Prisma.UuidFilter<"club_affiliations"> | string;
    user_id?: Prisma.UuidFilter<"club_affiliations"> | string;
    club_id?: Prisma.UuidFilter<"club_affiliations"> | string;
    role_title?: Prisma.StringNullableFilter<"club_affiliations"> | string | null;
    start_date?: Prisma.DateTimeFilter<"club_affiliations"> | Date | string;
    end_date?: Prisma.DateTimeNullableFilter<"club_affiliations"> | Date | string | null;
};
export type club_affiliationsCreateWithoutUsersInput = {
    id?: string;
    role_title?: string | null;
    start_date: Date | string;
    end_date?: Date | string | null;
    clubs: Prisma.clubsCreateNestedOneWithoutClub_affiliationsInput;
};
export type club_affiliationsUncheckedCreateWithoutUsersInput = {
    id?: string;
    club_id: string;
    role_title?: string | null;
    start_date: Date | string;
    end_date?: Date | string | null;
};
export type club_affiliationsCreateOrConnectWithoutUsersInput = {
    where: Prisma.club_affiliationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.club_affiliationsCreateWithoutUsersInput, Prisma.club_affiliationsUncheckedCreateWithoutUsersInput>;
};
export type club_affiliationsCreateManyUsersInputEnvelope = {
    data: Prisma.club_affiliationsCreateManyUsersInput | Prisma.club_affiliationsCreateManyUsersInput[];
    skipDuplicates?: boolean;
};
export type club_affiliationsUpsertWithWhereUniqueWithoutUsersInput = {
    where: Prisma.club_affiliationsWhereUniqueInput;
    update: Prisma.XOR<Prisma.club_affiliationsUpdateWithoutUsersInput, Prisma.club_affiliationsUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.club_affiliationsCreateWithoutUsersInput, Prisma.club_affiliationsUncheckedCreateWithoutUsersInput>;
};
export type club_affiliationsUpdateWithWhereUniqueWithoutUsersInput = {
    where: Prisma.club_affiliationsWhereUniqueInput;
    data: Prisma.XOR<Prisma.club_affiliationsUpdateWithoutUsersInput, Prisma.club_affiliationsUncheckedUpdateWithoutUsersInput>;
};
export type club_affiliationsUpdateManyWithWhereWithoutUsersInput = {
    where: Prisma.club_affiliationsScalarWhereInput;
    data: Prisma.XOR<Prisma.club_affiliationsUpdateManyMutationInput, Prisma.club_affiliationsUncheckedUpdateManyWithoutUsersInput>;
};
export type club_affiliationsCreateManyClubsInput = {
    id?: string;
    user_id: string;
    role_title?: string | null;
    start_date: Date | string;
    end_date?: Date | string | null;
};
export type club_affiliationsUpdateWithoutClubsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    users?: Prisma.usersUpdateOneRequiredWithoutClub_affiliationsNestedInput;
};
export type club_affiliationsUncheckedUpdateWithoutClubsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    role_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type club_affiliationsUncheckedUpdateManyWithoutClubsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    user_id?: Prisma.StringFieldUpdateOperationsInput | string;
    role_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type club_affiliationsCreateManyUsersInput = {
    id?: string;
    club_id: string;
    role_title?: string | null;
    start_date: Date | string;
    end_date?: Date | string | null;
};
export type club_affiliationsUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    role_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    clubs?: Prisma.clubsUpdateOneRequiredWithoutClub_affiliationsNestedInput;
};
export type club_affiliationsUncheckedUpdateWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    club_id?: Prisma.StringFieldUpdateOperationsInput | string;
    role_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type club_affiliationsUncheckedUpdateManyWithoutUsersInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    club_id?: Prisma.StringFieldUpdateOperationsInput | string;
    role_title?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    start_date?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    end_date?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
};
export type club_affiliationsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    club_id?: boolean;
    role_title?: boolean;
    start_date?: boolean;
    end_date?: boolean;
    clubs?: boolean | Prisma.clubsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["club_affiliations"]>;
export type club_affiliationsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    club_id?: boolean;
    role_title?: boolean;
    start_date?: boolean;
    end_date?: boolean;
    clubs?: boolean | Prisma.clubsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["club_affiliations"]>;
export type club_affiliationsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    user_id?: boolean;
    club_id?: boolean;
    role_title?: boolean;
    start_date?: boolean;
    end_date?: boolean;
    clubs?: boolean | Prisma.clubsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["club_affiliations"]>;
export type club_affiliationsSelectScalar = {
    id?: boolean;
    user_id?: boolean;
    club_id?: boolean;
    role_title?: boolean;
    start_date?: boolean;
    end_date?: boolean;
};
export type club_affiliationsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "user_id" | "club_id" | "role_title" | "start_date" | "end_date", ExtArgs["result"]["club_affiliations"]>;
export type club_affiliationsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    clubs?: boolean | Prisma.clubsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type club_affiliationsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    clubs?: boolean | Prisma.clubsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type club_affiliationsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    clubs?: boolean | Prisma.clubsDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.usersDefaultArgs<ExtArgs>;
};
export type $club_affiliationsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "club_affiliations";
    objects: {
        clubs: Prisma.$clubsPayload<ExtArgs>;
        users: Prisma.$usersPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        user_id: string;
        club_id: string;
        role_title: string | null;
        start_date: Date;
        end_date: Date | null;
    }, ExtArgs["result"]["club_affiliations"]>;
    composites: {};
};
export type club_affiliationsGetPayload<S extends boolean | null | undefined | club_affiliationsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$club_affiliationsPayload, S>;
export type club_affiliationsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<club_affiliationsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: Club_affiliationsCountAggregateInputType | true;
};
export interface club_affiliationsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['club_affiliations'];
        meta: {
            name: 'club_affiliations';
        };
    };
    findUnique<T extends club_affiliationsFindUniqueArgs>(args: Prisma.SelectSubset<T, club_affiliationsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__club_affiliationsClient<runtime.Types.Result.GetResult<Prisma.$club_affiliationsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends club_affiliationsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, club_affiliationsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__club_affiliationsClient<runtime.Types.Result.GetResult<Prisma.$club_affiliationsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends club_affiliationsFindFirstArgs>(args?: Prisma.SelectSubset<T, club_affiliationsFindFirstArgs<ExtArgs>>): Prisma.Prisma__club_affiliationsClient<runtime.Types.Result.GetResult<Prisma.$club_affiliationsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends club_affiliationsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, club_affiliationsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__club_affiliationsClient<runtime.Types.Result.GetResult<Prisma.$club_affiliationsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends club_affiliationsFindManyArgs>(args?: Prisma.SelectSubset<T, club_affiliationsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$club_affiliationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends club_affiliationsCreateArgs>(args: Prisma.SelectSubset<T, club_affiliationsCreateArgs<ExtArgs>>): Prisma.Prisma__club_affiliationsClient<runtime.Types.Result.GetResult<Prisma.$club_affiliationsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends club_affiliationsCreateManyArgs>(args?: Prisma.SelectSubset<T, club_affiliationsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends club_affiliationsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, club_affiliationsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$club_affiliationsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends club_affiliationsDeleteArgs>(args: Prisma.SelectSubset<T, club_affiliationsDeleteArgs<ExtArgs>>): Prisma.Prisma__club_affiliationsClient<runtime.Types.Result.GetResult<Prisma.$club_affiliationsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends club_affiliationsUpdateArgs>(args: Prisma.SelectSubset<T, club_affiliationsUpdateArgs<ExtArgs>>): Prisma.Prisma__club_affiliationsClient<runtime.Types.Result.GetResult<Prisma.$club_affiliationsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends club_affiliationsDeleteManyArgs>(args?: Prisma.SelectSubset<T, club_affiliationsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends club_affiliationsUpdateManyArgs>(args: Prisma.SelectSubset<T, club_affiliationsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends club_affiliationsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, club_affiliationsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$club_affiliationsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends club_affiliationsUpsertArgs>(args: Prisma.SelectSubset<T, club_affiliationsUpsertArgs<ExtArgs>>): Prisma.Prisma__club_affiliationsClient<runtime.Types.Result.GetResult<Prisma.$club_affiliationsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends club_affiliationsCountArgs>(args?: Prisma.Subset<T, club_affiliationsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], Club_affiliationsCountAggregateOutputType> : number>;
    aggregate<T extends Club_affiliationsAggregateArgs>(args: Prisma.Subset<T, Club_affiliationsAggregateArgs>): Prisma.PrismaPromise<GetClub_affiliationsAggregateType<T>>;
    groupBy<T extends club_affiliationsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: club_affiliationsGroupByArgs['orderBy'];
    } : {
        orderBy?: club_affiliationsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, club_affiliationsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetClub_affiliationsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: club_affiliationsFieldRefs;
}
export interface Prisma__club_affiliationsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    clubs<T extends Prisma.clubsDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.clubsDefaultArgs<ExtArgs>>): Prisma.Prisma__clubsClient<runtime.Types.Result.GetResult<Prisma.$clubsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    users<T extends Prisma.usersDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.usersDefaultArgs<ExtArgs>>): Prisma.Prisma__usersClient<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface club_affiliationsFieldRefs {
    readonly id: Prisma.FieldRef<"club_affiliations", 'String'>;
    readonly user_id: Prisma.FieldRef<"club_affiliations", 'String'>;
    readonly club_id: Prisma.FieldRef<"club_affiliations", 'String'>;
    readonly role_title: Prisma.FieldRef<"club_affiliations", 'String'>;
    readonly start_date: Prisma.FieldRef<"club_affiliations", 'DateTime'>;
    readonly end_date: Prisma.FieldRef<"club_affiliations", 'DateTime'>;
}
export type club_affiliationsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_affiliationsSelect<ExtArgs> | null;
    omit?: Prisma.club_affiliationsOmit<ExtArgs> | null;
    include?: Prisma.club_affiliationsInclude<ExtArgs> | null;
    where: Prisma.club_affiliationsWhereUniqueInput;
};
export type club_affiliationsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_affiliationsSelect<ExtArgs> | null;
    omit?: Prisma.club_affiliationsOmit<ExtArgs> | null;
    include?: Prisma.club_affiliationsInclude<ExtArgs> | null;
    where: Prisma.club_affiliationsWhereUniqueInput;
};
export type club_affiliationsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_affiliationsSelect<ExtArgs> | null;
    omit?: Prisma.club_affiliationsOmit<ExtArgs> | null;
    include?: Prisma.club_affiliationsInclude<ExtArgs> | null;
    where?: Prisma.club_affiliationsWhereInput;
    orderBy?: Prisma.club_affiliationsOrderByWithRelationInput | Prisma.club_affiliationsOrderByWithRelationInput[];
    cursor?: Prisma.club_affiliationsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Club_affiliationsScalarFieldEnum | Prisma.Club_affiliationsScalarFieldEnum[];
};
export type club_affiliationsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_affiliationsSelect<ExtArgs> | null;
    omit?: Prisma.club_affiliationsOmit<ExtArgs> | null;
    include?: Prisma.club_affiliationsInclude<ExtArgs> | null;
    where?: Prisma.club_affiliationsWhereInput;
    orderBy?: Prisma.club_affiliationsOrderByWithRelationInput | Prisma.club_affiliationsOrderByWithRelationInput[];
    cursor?: Prisma.club_affiliationsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Club_affiliationsScalarFieldEnum | Prisma.Club_affiliationsScalarFieldEnum[];
};
export type club_affiliationsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_affiliationsSelect<ExtArgs> | null;
    omit?: Prisma.club_affiliationsOmit<ExtArgs> | null;
    include?: Prisma.club_affiliationsInclude<ExtArgs> | null;
    where?: Prisma.club_affiliationsWhereInput;
    orderBy?: Prisma.club_affiliationsOrderByWithRelationInput | Prisma.club_affiliationsOrderByWithRelationInput[];
    cursor?: Prisma.club_affiliationsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.Club_affiliationsScalarFieldEnum | Prisma.Club_affiliationsScalarFieldEnum[];
};
export type club_affiliationsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_affiliationsSelect<ExtArgs> | null;
    omit?: Prisma.club_affiliationsOmit<ExtArgs> | null;
    include?: Prisma.club_affiliationsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.club_affiliationsCreateInput, Prisma.club_affiliationsUncheckedCreateInput>;
};
export type club_affiliationsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.club_affiliationsCreateManyInput | Prisma.club_affiliationsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type club_affiliationsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_affiliationsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.club_affiliationsOmit<ExtArgs> | null;
    data: Prisma.club_affiliationsCreateManyInput | Prisma.club_affiliationsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.club_affiliationsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type club_affiliationsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_affiliationsSelect<ExtArgs> | null;
    omit?: Prisma.club_affiliationsOmit<ExtArgs> | null;
    include?: Prisma.club_affiliationsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.club_affiliationsUpdateInput, Prisma.club_affiliationsUncheckedUpdateInput>;
    where: Prisma.club_affiliationsWhereUniqueInput;
};
export type club_affiliationsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.club_affiliationsUpdateManyMutationInput, Prisma.club_affiliationsUncheckedUpdateManyInput>;
    where?: Prisma.club_affiliationsWhereInput;
    limit?: number;
};
export type club_affiliationsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_affiliationsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.club_affiliationsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.club_affiliationsUpdateManyMutationInput, Prisma.club_affiliationsUncheckedUpdateManyInput>;
    where?: Prisma.club_affiliationsWhereInput;
    limit?: number;
    include?: Prisma.club_affiliationsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type club_affiliationsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_affiliationsSelect<ExtArgs> | null;
    omit?: Prisma.club_affiliationsOmit<ExtArgs> | null;
    include?: Prisma.club_affiliationsInclude<ExtArgs> | null;
    where: Prisma.club_affiliationsWhereUniqueInput;
    create: Prisma.XOR<Prisma.club_affiliationsCreateInput, Prisma.club_affiliationsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.club_affiliationsUpdateInput, Prisma.club_affiliationsUncheckedUpdateInput>;
};
export type club_affiliationsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_affiliationsSelect<ExtArgs> | null;
    omit?: Prisma.club_affiliationsOmit<ExtArgs> | null;
    include?: Prisma.club_affiliationsInclude<ExtArgs> | null;
    where: Prisma.club_affiliationsWhereUniqueInput;
};
export type club_affiliationsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.club_affiliationsWhereInput;
    limit?: number;
};
export type club_affiliationsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.club_affiliationsSelect<ExtArgs> | null;
    omit?: Prisma.club_affiliationsOmit<ExtArgs> | null;
    include?: Prisma.club_affiliationsInclude<ExtArgs> | null;
};
