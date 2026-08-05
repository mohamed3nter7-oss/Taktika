import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type clubsModel = runtime.Types.Result.DefaultSelection<Prisma.$clubsPayload>;
export type AggregateClubs = {
    _count: ClubsCountAggregateOutputType | null;
    _avg: ClubsAvgAggregateOutputType | null;
    _sum: ClubsSumAggregateOutputType | null;
    _min: ClubsMinAggregateOutputType | null;
    _max: ClubsMaxAggregateOutputType | null;
};
export type ClubsAvgAggregateOutputType = {
    country_id: number | null;
};
export type ClubsSumAggregateOutputType = {
    country_id: number | null;
};
export type ClubsMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    league_id: string | null;
    country_id: number | null;
    contact_info: string | null;
    created_at: Date | null;
};
export type ClubsMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    league_id: string | null;
    country_id: number | null;
    contact_info: string | null;
    created_at: Date | null;
};
export type ClubsCountAggregateOutputType = {
    id: number;
    name: number;
    league_id: number;
    country_id: number;
    contact_info: number;
    created_at: number;
    _all: number;
};
export type ClubsAvgAggregateInputType = {
    country_id?: true;
};
export type ClubsSumAggregateInputType = {
    country_id?: true;
};
export type ClubsMinAggregateInputType = {
    id?: true;
    name?: true;
    league_id?: true;
    country_id?: true;
    contact_info?: true;
    created_at?: true;
};
export type ClubsMaxAggregateInputType = {
    id?: true;
    name?: true;
    league_id?: true;
    country_id?: true;
    contact_info?: true;
    created_at?: true;
};
export type ClubsCountAggregateInputType = {
    id?: true;
    name?: true;
    league_id?: true;
    country_id?: true;
    contact_info?: true;
    created_at?: true;
    _all?: true;
};
export type ClubsAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.clubsWhereInput;
    orderBy?: Prisma.clubsOrderByWithRelationInput | Prisma.clubsOrderByWithRelationInput[];
    cursor?: Prisma.clubsWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | ClubsCountAggregateInputType;
    _avg?: ClubsAvgAggregateInputType;
    _sum?: ClubsSumAggregateInputType;
    _min?: ClubsMinAggregateInputType;
    _max?: ClubsMaxAggregateInputType;
};
export type GetClubsAggregateType<T extends ClubsAggregateArgs> = {
    [P in keyof T & keyof AggregateClubs]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateClubs[P]> : Prisma.GetScalarType<T[P], AggregateClubs[P]>;
};
export type clubsGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.clubsWhereInput;
    orderBy?: Prisma.clubsOrderByWithAggregationInput | Prisma.clubsOrderByWithAggregationInput[];
    by: Prisma.ClubsScalarFieldEnum[] | Prisma.ClubsScalarFieldEnum;
    having?: Prisma.clubsScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: ClubsCountAggregateInputType | true;
    _avg?: ClubsAvgAggregateInputType;
    _sum?: ClubsSumAggregateInputType;
    _min?: ClubsMinAggregateInputType;
    _max?: ClubsMaxAggregateInputType;
};
export type ClubsGroupByOutputType = {
    id: string;
    name: string;
    league_id: string | null;
    country_id: number;
    contact_info: string | null;
    created_at: Date;
    _count: ClubsCountAggregateOutputType | null;
    _avg: ClubsAvgAggregateOutputType | null;
    _sum: ClubsSumAggregateOutputType | null;
    _min: ClubsMinAggregateOutputType | null;
    _max: ClubsMaxAggregateOutputType | null;
};
export type GetClubsGroupByPayload<T extends clubsGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<ClubsGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof ClubsGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], ClubsGroupByOutputType[P]> : Prisma.GetScalarType<T[P], ClubsGroupByOutputType[P]>;
}>>;
export type clubsWhereInput = {
    AND?: Prisma.clubsWhereInput | Prisma.clubsWhereInput[];
    OR?: Prisma.clubsWhereInput[];
    NOT?: Prisma.clubsWhereInput | Prisma.clubsWhereInput[];
    id?: Prisma.UuidFilter<"clubs"> | string;
    name?: Prisma.StringFilter<"clubs"> | string;
    league_id?: Prisma.UuidNullableFilter<"clubs"> | string | null;
    country_id?: Prisma.IntFilter<"clubs"> | number;
    contact_info?: Prisma.StringNullableFilter<"clubs"> | string | null;
    created_at?: Prisma.DateTimeFilter<"clubs"> | Date | string;
    club_admin_profiles?: Prisma.Club_admin_profilesListRelationFilter;
    club_affiliations?: Prisma.Club_affiliationsListRelationFilter;
    countries?: Prisma.XOR<Prisma.CountriesScalarRelationFilter, Prisma.countriesWhereInput>;
    leagues?: Prisma.XOR<Prisma.LeaguesNullableScalarRelationFilter, Prisma.leaguesWhereInput> | null;
};
export type clubsOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    league_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    country_id?: Prisma.SortOrder;
    contact_info?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    club_admin_profiles?: Prisma.club_admin_profilesOrderByRelationAggregateInput;
    club_affiliations?: Prisma.club_affiliationsOrderByRelationAggregateInput;
    countries?: Prisma.countriesOrderByWithRelationInput;
    leagues?: Prisma.leaguesOrderByWithRelationInput;
};
export type clubsWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.clubsWhereInput | Prisma.clubsWhereInput[];
    OR?: Prisma.clubsWhereInput[];
    NOT?: Prisma.clubsWhereInput | Prisma.clubsWhereInput[];
    name?: Prisma.StringFilter<"clubs"> | string;
    league_id?: Prisma.UuidNullableFilter<"clubs"> | string | null;
    country_id?: Prisma.IntFilter<"clubs"> | number;
    contact_info?: Prisma.StringNullableFilter<"clubs"> | string | null;
    created_at?: Prisma.DateTimeFilter<"clubs"> | Date | string;
    club_admin_profiles?: Prisma.Club_admin_profilesListRelationFilter;
    club_affiliations?: Prisma.Club_affiliationsListRelationFilter;
    countries?: Prisma.XOR<Prisma.CountriesScalarRelationFilter, Prisma.countriesWhereInput>;
    leagues?: Prisma.XOR<Prisma.LeaguesNullableScalarRelationFilter, Prisma.leaguesWhereInput> | null;
}, "id">;
export type clubsOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    league_id?: Prisma.SortOrderInput | Prisma.SortOrder;
    country_id?: Prisma.SortOrder;
    contact_info?: Prisma.SortOrderInput | Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
    _count?: Prisma.clubsCountOrderByAggregateInput;
    _avg?: Prisma.clubsAvgOrderByAggregateInput;
    _max?: Prisma.clubsMaxOrderByAggregateInput;
    _min?: Prisma.clubsMinOrderByAggregateInput;
    _sum?: Prisma.clubsSumOrderByAggregateInput;
};
export type clubsScalarWhereWithAggregatesInput = {
    AND?: Prisma.clubsScalarWhereWithAggregatesInput | Prisma.clubsScalarWhereWithAggregatesInput[];
    OR?: Prisma.clubsScalarWhereWithAggregatesInput[];
    NOT?: Prisma.clubsScalarWhereWithAggregatesInput | Prisma.clubsScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"clubs"> | string;
    name?: Prisma.StringWithAggregatesFilter<"clubs"> | string;
    league_id?: Prisma.UuidNullableWithAggregatesFilter<"clubs"> | string | null;
    country_id?: Prisma.IntWithAggregatesFilter<"clubs"> | number;
    contact_info?: Prisma.StringNullableWithAggregatesFilter<"clubs"> | string | null;
    created_at?: Prisma.DateTimeWithAggregatesFilter<"clubs"> | Date | string;
};
export type clubsCreateInput = {
    id?: string;
    name: string;
    contact_info?: string | null;
    created_at?: Date | string;
    club_admin_profiles?: Prisma.club_admin_profilesCreateNestedManyWithoutClubsInput;
    club_affiliations?: Prisma.club_affiliationsCreateNestedManyWithoutClubsInput;
    countries: Prisma.countriesCreateNestedOneWithoutClubsInput;
    leagues?: Prisma.leaguesCreateNestedOneWithoutClubsInput;
};
export type clubsUncheckedCreateInput = {
    id?: string;
    name: string;
    league_id?: string | null;
    country_id: number;
    contact_info?: string | null;
    created_at?: Date | string;
    club_admin_profiles?: Prisma.club_admin_profilesUncheckedCreateNestedManyWithoutClubsInput;
    club_affiliations?: Prisma.club_affiliationsUncheckedCreateNestedManyWithoutClubsInput;
};
export type clubsUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    contact_info?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    club_admin_profiles?: Prisma.club_admin_profilesUpdateManyWithoutClubsNestedInput;
    club_affiliations?: Prisma.club_affiliationsUpdateManyWithoutClubsNestedInput;
    countries?: Prisma.countriesUpdateOneRequiredWithoutClubsNestedInput;
    leagues?: Prisma.leaguesUpdateOneWithoutClubsNestedInput;
};
export type clubsUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    league_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country_id?: Prisma.IntFieldUpdateOperationsInput | number;
    contact_info?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    club_admin_profiles?: Prisma.club_admin_profilesUncheckedUpdateManyWithoutClubsNestedInput;
    club_affiliations?: Prisma.club_affiliationsUncheckedUpdateManyWithoutClubsNestedInput;
};
export type clubsCreateManyInput = {
    id?: string;
    name: string;
    league_id?: string | null;
    country_id: number;
    contact_info?: string | null;
    created_at?: Date | string;
};
export type clubsUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    contact_info?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type clubsUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    league_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country_id?: Prisma.IntFieldUpdateOperationsInput | number;
    contact_info?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ClubsScalarRelationFilter = {
    is?: Prisma.clubsWhereInput;
    isNot?: Prisma.clubsWhereInput;
};
export type clubsCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    league_id?: Prisma.SortOrder;
    country_id?: Prisma.SortOrder;
    contact_info?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type clubsAvgOrderByAggregateInput = {
    country_id?: Prisma.SortOrder;
};
export type clubsMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    league_id?: Prisma.SortOrder;
    country_id?: Prisma.SortOrder;
    contact_info?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type clubsMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    league_id?: Prisma.SortOrder;
    country_id?: Prisma.SortOrder;
    contact_info?: Prisma.SortOrder;
    created_at?: Prisma.SortOrder;
};
export type clubsSumOrderByAggregateInput = {
    country_id?: Prisma.SortOrder;
};
export type ClubsListRelationFilter = {
    every?: Prisma.clubsWhereInput;
    some?: Prisma.clubsWhereInput;
    none?: Prisma.clubsWhereInput;
};
export type clubsOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type clubsCreateNestedOneWithoutClub_admin_profilesInput = {
    create?: Prisma.XOR<Prisma.clubsCreateWithoutClub_admin_profilesInput, Prisma.clubsUncheckedCreateWithoutClub_admin_profilesInput>;
    connectOrCreate?: Prisma.clubsCreateOrConnectWithoutClub_admin_profilesInput;
    connect?: Prisma.clubsWhereUniqueInput;
};
export type clubsUpdateOneRequiredWithoutClub_admin_profilesNestedInput = {
    create?: Prisma.XOR<Prisma.clubsCreateWithoutClub_admin_profilesInput, Prisma.clubsUncheckedCreateWithoutClub_admin_profilesInput>;
    connectOrCreate?: Prisma.clubsCreateOrConnectWithoutClub_admin_profilesInput;
    upsert?: Prisma.clubsUpsertWithoutClub_admin_profilesInput;
    connect?: Prisma.clubsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.clubsUpdateToOneWithWhereWithoutClub_admin_profilesInput, Prisma.clubsUpdateWithoutClub_admin_profilesInput>, Prisma.clubsUncheckedUpdateWithoutClub_admin_profilesInput>;
};
export type clubsCreateNestedOneWithoutClub_affiliationsInput = {
    create?: Prisma.XOR<Prisma.clubsCreateWithoutClub_affiliationsInput, Prisma.clubsUncheckedCreateWithoutClub_affiliationsInput>;
    connectOrCreate?: Prisma.clubsCreateOrConnectWithoutClub_affiliationsInput;
    connect?: Prisma.clubsWhereUniqueInput;
};
export type clubsUpdateOneRequiredWithoutClub_affiliationsNestedInput = {
    create?: Prisma.XOR<Prisma.clubsCreateWithoutClub_affiliationsInput, Prisma.clubsUncheckedCreateWithoutClub_affiliationsInput>;
    connectOrCreate?: Prisma.clubsCreateOrConnectWithoutClub_affiliationsInput;
    upsert?: Prisma.clubsUpsertWithoutClub_affiliationsInput;
    connect?: Prisma.clubsWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.clubsUpdateToOneWithWhereWithoutClub_affiliationsInput, Prisma.clubsUpdateWithoutClub_affiliationsInput>, Prisma.clubsUncheckedUpdateWithoutClub_affiliationsInput>;
};
export type clubsCreateNestedManyWithoutCountriesInput = {
    create?: Prisma.XOR<Prisma.clubsCreateWithoutCountriesInput, Prisma.clubsUncheckedCreateWithoutCountriesInput> | Prisma.clubsCreateWithoutCountriesInput[] | Prisma.clubsUncheckedCreateWithoutCountriesInput[];
    connectOrCreate?: Prisma.clubsCreateOrConnectWithoutCountriesInput | Prisma.clubsCreateOrConnectWithoutCountriesInput[];
    createMany?: Prisma.clubsCreateManyCountriesInputEnvelope;
    connect?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
};
export type clubsUncheckedCreateNestedManyWithoutCountriesInput = {
    create?: Prisma.XOR<Prisma.clubsCreateWithoutCountriesInput, Prisma.clubsUncheckedCreateWithoutCountriesInput> | Prisma.clubsCreateWithoutCountriesInput[] | Prisma.clubsUncheckedCreateWithoutCountriesInput[];
    connectOrCreate?: Prisma.clubsCreateOrConnectWithoutCountriesInput | Prisma.clubsCreateOrConnectWithoutCountriesInput[];
    createMany?: Prisma.clubsCreateManyCountriesInputEnvelope;
    connect?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
};
export type clubsUpdateManyWithoutCountriesNestedInput = {
    create?: Prisma.XOR<Prisma.clubsCreateWithoutCountriesInput, Prisma.clubsUncheckedCreateWithoutCountriesInput> | Prisma.clubsCreateWithoutCountriesInput[] | Prisma.clubsUncheckedCreateWithoutCountriesInput[];
    connectOrCreate?: Prisma.clubsCreateOrConnectWithoutCountriesInput | Prisma.clubsCreateOrConnectWithoutCountriesInput[];
    upsert?: Prisma.clubsUpsertWithWhereUniqueWithoutCountriesInput | Prisma.clubsUpsertWithWhereUniqueWithoutCountriesInput[];
    createMany?: Prisma.clubsCreateManyCountriesInputEnvelope;
    set?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
    disconnect?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
    delete?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
    connect?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
    update?: Prisma.clubsUpdateWithWhereUniqueWithoutCountriesInput | Prisma.clubsUpdateWithWhereUniqueWithoutCountriesInput[];
    updateMany?: Prisma.clubsUpdateManyWithWhereWithoutCountriesInput | Prisma.clubsUpdateManyWithWhereWithoutCountriesInput[];
    deleteMany?: Prisma.clubsScalarWhereInput | Prisma.clubsScalarWhereInput[];
};
export type clubsUncheckedUpdateManyWithoutCountriesNestedInput = {
    create?: Prisma.XOR<Prisma.clubsCreateWithoutCountriesInput, Prisma.clubsUncheckedCreateWithoutCountriesInput> | Prisma.clubsCreateWithoutCountriesInput[] | Prisma.clubsUncheckedCreateWithoutCountriesInput[];
    connectOrCreate?: Prisma.clubsCreateOrConnectWithoutCountriesInput | Prisma.clubsCreateOrConnectWithoutCountriesInput[];
    upsert?: Prisma.clubsUpsertWithWhereUniqueWithoutCountriesInput | Prisma.clubsUpsertWithWhereUniqueWithoutCountriesInput[];
    createMany?: Prisma.clubsCreateManyCountriesInputEnvelope;
    set?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
    disconnect?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
    delete?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
    connect?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
    update?: Prisma.clubsUpdateWithWhereUniqueWithoutCountriesInput | Prisma.clubsUpdateWithWhereUniqueWithoutCountriesInput[];
    updateMany?: Prisma.clubsUpdateManyWithWhereWithoutCountriesInput | Prisma.clubsUpdateManyWithWhereWithoutCountriesInput[];
    deleteMany?: Prisma.clubsScalarWhereInput | Prisma.clubsScalarWhereInput[];
};
export type clubsCreateNestedManyWithoutLeaguesInput = {
    create?: Prisma.XOR<Prisma.clubsCreateWithoutLeaguesInput, Prisma.clubsUncheckedCreateWithoutLeaguesInput> | Prisma.clubsCreateWithoutLeaguesInput[] | Prisma.clubsUncheckedCreateWithoutLeaguesInput[];
    connectOrCreate?: Prisma.clubsCreateOrConnectWithoutLeaguesInput | Prisma.clubsCreateOrConnectWithoutLeaguesInput[];
    createMany?: Prisma.clubsCreateManyLeaguesInputEnvelope;
    connect?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
};
export type clubsUncheckedCreateNestedManyWithoutLeaguesInput = {
    create?: Prisma.XOR<Prisma.clubsCreateWithoutLeaguesInput, Prisma.clubsUncheckedCreateWithoutLeaguesInput> | Prisma.clubsCreateWithoutLeaguesInput[] | Prisma.clubsUncheckedCreateWithoutLeaguesInput[];
    connectOrCreate?: Prisma.clubsCreateOrConnectWithoutLeaguesInput | Prisma.clubsCreateOrConnectWithoutLeaguesInput[];
    createMany?: Prisma.clubsCreateManyLeaguesInputEnvelope;
    connect?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
};
export type clubsUpdateManyWithoutLeaguesNestedInput = {
    create?: Prisma.XOR<Prisma.clubsCreateWithoutLeaguesInput, Prisma.clubsUncheckedCreateWithoutLeaguesInput> | Prisma.clubsCreateWithoutLeaguesInput[] | Prisma.clubsUncheckedCreateWithoutLeaguesInput[];
    connectOrCreate?: Prisma.clubsCreateOrConnectWithoutLeaguesInput | Prisma.clubsCreateOrConnectWithoutLeaguesInput[];
    upsert?: Prisma.clubsUpsertWithWhereUniqueWithoutLeaguesInput | Prisma.clubsUpsertWithWhereUniqueWithoutLeaguesInput[];
    createMany?: Prisma.clubsCreateManyLeaguesInputEnvelope;
    set?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
    disconnect?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
    delete?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
    connect?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
    update?: Prisma.clubsUpdateWithWhereUniqueWithoutLeaguesInput | Prisma.clubsUpdateWithWhereUniqueWithoutLeaguesInput[];
    updateMany?: Prisma.clubsUpdateManyWithWhereWithoutLeaguesInput | Prisma.clubsUpdateManyWithWhereWithoutLeaguesInput[];
    deleteMany?: Prisma.clubsScalarWhereInput | Prisma.clubsScalarWhereInput[];
};
export type clubsUncheckedUpdateManyWithoutLeaguesNestedInput = {
    create?: Prisma.XOR<Prisma.clubsCreateWithoutLeaguesInput, Prisma.clubsUncheckedCreateWithoutLeaguesInput> | Prisma.clubsCreateWithoutLeaguesInput[] | Prisma.clubsUncheckedCreateWithoutLeaguesInput[];
    connectOrCreate?: Prisma.clubsCreateOrConnectWithoutLeaguesInput | Prisma.clubsCreateOrConnectWithoutLeaguesInput[];
    upsert?: Prisma.clubsUpsertWithWhereUniqueWithoutLeaguesInput | Prisma.clubsUpsertWithWhereUniqueWithoutLeaguesInput[];
    createMany?: Prisma.clubsCreateManyLeaguesInputEnvelope;
    set?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
    disconnect?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
    delete?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
    connect?: Prisma.clubsWhereUniqueInput | Prisma.clubsWhereUniqueInput[];
    update?: Prisma.clubsUpdateWithWhereUniqueWithoutLeaguesInput | Prisma.clubsUpdateWithWhereUniqueWithoutLeaguesInput[];
    updateMany?: Prisma.clubsUpdateManyWithWhereWithoutLeaguesInput | Prisma.clubsUpdateManyWithWhereWithoutLeaguesInput[];
    deleteMany?: Prisma.clubsScalarWhereInput | Prisma.clubsScalarWhereInput[];
};
export type clubsCreateWithoutClub_admin_profilesInput = {
    id?: string;
    name: string;
    contact_info?: string | null;
    created_at?: Date | string;
    club_affiliations?: Prisma.club_affiliationsCreateNestedManyWithoutClubsInput;
    countries: Prisma.countriesCreateNestedOneWithoutClubsInput;
    leagues?: Prisma.leaguesCreateNestedOneWithoutClubsInput;
};
export type clubsUncheckedCreateWithoutClub_admin_profilesInput = {
    id?: string;
    name: string;
    league_id?: string | null;
    country_id: number;
    contact_info?: string | null;
    created_at?: Date | string;
    club_affiliations?: Prisma.club_affiliationsUncheckedCreateNestedManyWithoutClubsInput;
};
export type clubsCreateOrConnectWithoutClub_admin_profilesInput = {
    where: Prisma.clubsWhereUniqueInput;
    create: Prisma.XOR<Prisma.clubsCreateWithoutClub_admin_profilesInput, Prisma.clubsUncheckedCreateWithoutClub_admin_profilesInput>;
};
export type clubsUpsertWithoutClub_admin_profilesInput = {
    update: Prisma.XOR<Prisma.clubsUpdateWithoutClub_admin_profilesInput, Prisma.clubsUncheckedUpdateWithoutClub_admin_profilesInput>;
    create: Prisma.XOR<Prisma.clubsCreateWithoutClub_admin_profilesInput, Prisma.clubsUncheckedCreateWithoutClub_admin_profilesInput>;
    where?: Prisma.clubsWhereInput;
};
export type clubsUpdateToOneWithWhereWithoutClub_admin_profilesInput = {
    where?: Prisma.clubsWhereInput;
    data: Prisma.XOR<Prisma.clubsUpdateWithoutClub_admin_profilesInput, Prisma.clubsUncheckedUpdateWithoutClub_admin_profilesInput>;
};
export type clubsUpdateWithoutClub_admin_profilesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    contact_info?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    club_affiliations?: Prisma.club_affiliationsUpdateManyWithoutClubsNestedInput;
    countries?: Prisma.countriesUpdateOneRequiredWithoutClubsNestedInput;
    leagues?: Prisma.leaguesUpdateOneWithoutClubsNestedInput;
};
export type clubsUncheckedUpdateWithoutClub_admin_profilesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    league_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country_id?: Prisma.IntFieldUpdateOperationsInput | number;
    contact_info?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    club_affiliations?: Prisma.club_affiliationsUncheckedUpdateManyWithoutClubsNestedInput;
};
export type clubsCreateWithoutClub_affiliationsInput = {
    id?: string;
    name: string;
    contact_info?: string | null;
    created_at?: Date | string;
    club_admin_profiles?: Prisma.club_admin_profilesCreateNestedManyWithoutClubsInput;
    countries: Prisma.countriesCreateNestedOneWithoutClubsInput;
    leagues?: Prisma.leaguesCreateNestedOneWithoutClubsInput;
};
export type clubsUncheckedCreateWithoutClub_affiliationsInput = {
    id?: string;
    name: string;
    league_id?: string | null;
    country_id: number;
    contact_info?: string | null;
    created_at?: Date | string;
    club_admin_profiles?: Prisma.club_admin_profilesUncheckedCreateNestedManyWithoutClubsInput;
};
export type clubsCreateOrConnectWithoutClub_affiliationsInput = {
    where: Prisma.clubsWhereUniqueInput;
    create: Prisma.XOR<Prisma.clubsCreateWithoutClub_affiliationsInput, Prisma.clubsUncheckedCreateWithoutClub_affiliationsInput>;
};
export type clubsUpsertWithoutClub_affiliationsInput = {
    update: Prisma.XOR<Prisma.clubsUpdateWithoutClub_affiliationsInput, Prisma.clubsUncheckedUpdateWithoutClub_affiliationsInput>;
    create: Prisma.XOR<Prisma.clubsCreateWithoutClub_affiliationsInput, Prisma.clubsUncheckedCreateWithoutClub_affiliationsInput>;
    where?: Prisma.clubsWhereInput;
};
export type clubsUpdateToOneWithWhereWithoutClub_affiliationsInput = {
    where?: Prisma.clubsWhereInput;
    data: Prisma.XOR<Prisma.clubsUpdateWithoutClub_affiliationsInput, Prisma.clubsUncheckedUpdateWithoutClub_affiliationsInput>;
};
export type clubsUpdateWithoutClub_affiliationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    contact_info?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    club_admin_profiles?: Prisma.club_admin_profilesUpdateManyWithoutClubsNestedInput;
    countries?: Prisma.countriesUpdateOneRequiredWithoutClubsNestedInput;
    leagues?: Prisma.leaguesUpdateOneWithoutClubsNestedInput;
};
export type clubsUncheckedUpdateWithoutClub_affiliationsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    league_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    country_id?: Prisma.IntFieldUpdateOperationsInput | number;
    contact_info?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    club_admin_profiles?: Prisma.club_admin_profilesUncheckedUpdateManyWithoutClubsNestedInput;
};
export type clubsCreateWithoutCountriesInput = {
    id?: string;
    name: string;
    contact_info?: string | null;
    created_at?: Date | string;
    club_admin_profiles?: Prisma.club_admin_profilesCreateNestedManyWithoutClubsInput;
    club_affiliations?: Prisma.club_affiliationsCreateNestedManyWithoutClubsInput;
    leagues?: Prisma.leaguesCreateNestedOneWithoutClubsInput;
};
export type clubsUncheckedCreateWithoutCountriesInput = {
    id?: string;
    name: string;
    league_id?: string | null;
    contact_info?: string | null;
    created_at?: Date | string;
    club_admin_profiles?: Prisma.club_admin_profilesUncheckedCreateNestedManyWithoutClubsInput;
    club_affiliations?: Prisma.club_affiliationsUncheckedCreateNestedManyWithoutClubsInput;
};
export type clubsCreateOrConnectWithoutCountriesInput = {
    where: Prisma.clubsWhereUniqueInput;
    create: Prisma.XOR<Prisma.clubsCreateWithoutCountriesInput, Prisma.clubsUncheckedCreateWithoutCountriesInput>;
};
export type clubsCreateManyCountriesInputEnvelope = {
    data: Prisma.clubsCreateManyCountriesInput | Prisma.clubsCreateManyCountriesInput[];
    skipDuplicates?: boolean;
};
export type clubsUpsertWithWhereUniqueWithoutCountriesInput = {
    where: Prisma.clubsWhereUniqueInput;
    update: Prisma.XOR<Prisma.clubsUpdateWithoutCountriesInput, Prisma.clubsUncheckedUpdateWithoutCountriesInput>;
    create: Prisma.XOR<Prisma.clubsCreateWithoutCountriesInput, Prisma.clubsUncheckedCreateWithoutCountriesInput>;
};
export type clubsUpdateWithWhereUniqueWithoutCountriesInput = {
    where: Prisma.clubsWhereUniqueInput;
    data: Prisma.XOR<Prisma.clubsUpdateWithoutCountriesInput, Prisma.clubsUncheckedUpdateWithoutCountriesInput>;
};
export type clubsUpdateManyWithWhereWithoutCountriesInput = {
    where: Prisma.clubsScalarWhereInput;
    data: Prisma.XOR<Prisma.clubsUpdateManyMutationInput, Prisma.clubsUncheckedUpdateManyWithoutCountriesInput>;
};
export type clubsScalarWhereInput = {
    AND?: Prisma.clubsScalarWhereInput | Prisma.clubsScalarWhereInput[];
    OR?: Prisma.clubsScalarWhereInput[];
    NOT?: Prisma.clubsScalarWhereInput | Prisma.clubsScalarWhereInput[];
    id?: Prisma.UuidFilter<"clubs"> | string;
    name?: Prisma.StringFilter<"clubs"> | string;
    league_id?: Prisma.UuidNullableFilter<"clubs"> | string | null;
    country_id?: Prisma.IntFilter<"clubs"> | number;
    contact_info?: Prisma.StringNullableFilter<"clubs"> | string | null;
    created_at?: Prisma.DateTimeFilter<"clubs"> | Date | string;
};
export type clubsCreateWithoutLeaguesInput = {
    id?: string;
    name: string;
    contact_info?: string | null;
    created_at?: Date | string;
    club_admin_profiles?: Prisma.club_admin_profilesCreateNestedManyWithoutClubsInput;
    club_affiliations?: Prisma.club_affiliationsCreateNestedManyWithoutClubsInput;
    countries: Prisma.countriesCreateNestedOneWithoutClubsInput;
};
export type clubsUncheckedCreateWithoutLeaguesInput = {
    id?: string;
    name: string;
    country_id: number;
    contact_info?: string | null;
    created_at?: Date | string;
    club_admin_profiles?: Prisma.club_admin_profilesUncheckedCreateNestedManyWithoutClubsInput;
    club_affiliations?: Prisma.club_affiliationsUncheckedCreateNestedManyWithoutClubsInput;
};
export type clubsCreateOrConnectWithoutLeaguesInput = {
    where: Prisma.clubsWhereUniqueInput;
    create: Prisma.XOR<Prisma.clubsCreateWithoutLeaguesInput, Prisma.clubsUncheckedCreateWithoutLeaguesInput>;
};
export type clubsCreateManyLeaguesInputEnvelope = {
    data: Prisma.clubsCreateManyLeaguesInput | Prisma.clubsCreateManyLeaguesInput[];
    skipDuplicates?: boolean;
};
export type clubsUpsertWithWhereUniqueWithoutLeaguesInput = {
    where: Prisma.clubsWhereUniqueInput;
    update: Prisma.XOR<Prisma.clubsUpdateWithoutLeaguesInput, Prisma.clubsUncheckedUpdateWithoutLeaguesInput>;
    create: Prisma.XOR<Prisma.clubsCreateWithoutLeaguesInput, Prisma.clubsUncheckedCreateWithoutLeaguesInput>;
};
export type clubsUpdateWithWhereUniqueWithoutLeaguesInput = {
    where: Prisma.clubsWhereUniqueInput;
    data: Prisma.XOR<Prisma.clubsUpdateWithoutLeaguesInput, Prisma.clubsUncheckedUpdateWithoutLeaguesInput>;
};
export type clubsUpdateManyWithWhereWithoutLeaguesInput = {
    where: Prisma.clubsScalarWhereInput;
    data: Prisma.XOR<Prisma.clubsUpdateManyMutationInput, Prisma.clubsUncheckedUpdateManyWithoutLeaguesInput>;
};
export type clubsCreateManyCountriesInput = {
    id?: string;
    name: string;
    league_id?: string | null;
    contact_info?: string | null;
    created_at?: Date | string;
};
export type clubsUpdateWithoutCountriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    contact_info?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    club_admin_profiles?: Prisma.club_admin_profilesUpdateManyWithoutClubsNestedInput;
    club_affiliations?: Prisma.club_affiliationsUpdateManyWithoutClubsNestedInput;
    leagues?: Prisma.leaguesUpdateOneWithoutClubsNestedInput;
};
export type clubsUncheckedUpdateWithoutCountriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    league_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    contact_info?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    club_admin_profiles?: Prisma.club_admin_profilesUncheckedUpdateManyWithoutClubsNestedInput;
    club_affiliations?: Prisma.club_affiliationsUncheckedUpdateManyWithoutClubsNestedInput;
};
export type clubsUncheckedUpdateManyWithoutCountriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    league_id?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    contact_info?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type clubsCreateManyLeaguesInput = {
    id?: string;
    name: string;
    country_id: number;
    contact_info?: string | null;
    created_at?: Date | string;
};
export type clubsUpdateWithoutLeaguesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    contact_info?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    club_admin_profiles?: Prisma.club_admin_profilesUpdateManyWithoutClubsNestedInput;
    club_affiliations?: Prisma.club_affiliationsUpdateManyWithoutClubsNestedInput;
    countries?: Prisma.countriesUpdateOneRequiredWithoutClubsNestedInput;
};
export type clubsUncheckedUpdateWithoutLeaguesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    country_id?: Prisma.IntFieldUpdateOperationsInput | number;
    contact_info?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    club_admin_profiles?: Prisma.club_admin_profilesUncheckedUpdateManyWithoutClubsNestedInput;
    club_affiliations?: Prisma.club_affiliationsUncheckedUpdateManyWithoutClubsNestedInput;
};
export type clubsUncheckedUpdateManyWithoutLeaguesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    country_id?: Prisma.IntFieldUpdateOperationsInput | number;
    contact_info?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    created_at?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type ClubsCountOutputType = {
    club_admin_profiles: number;
    club_affiliations: number;
};
export type ClubsCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    club_admin_profiles?: boolean | ClubsCountOutputTypeCountClub_admin_profilesArgs;
    club_affiliations?: boolean | ClubsCountOutputTypeCountClub_affiliationsArgs;
};
export type ClubsCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.ClubsCountOutputTypeSelect<ExtArgs> | null;
};
export type ClubsCountOutputTypeCountClub_admin_profilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.club_admin_profilesWhereInput;
};
export type ClubsCountOutputTypeCountClub_affiliationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.club_affiliationsWhereInput;
};
export type clubsSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    league_id?: boolean;
    country_id?: boolean;
    contact_info?: boolean;
    created_at?: boolean;
    club_admin_profiles?: boolean | Prisma.clubs$club_admin_profilesArgs<ExtArgs>;
    club_affiliations?: boolean | Prisma.clubs$club_affiliationsArgs<ExtArgs>;
    countries?: boolean | Prisma.countriesDefaultArgs<ExtArgs>;
    leagues?: boolean | Prisma.clubs$leaguesArgs<ExtArgs>;
    _count?: boolean | Prisma.ClubsCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["clubs"]>;
export type clubsSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    league_id?: boolean;
    country_id?: boolean;
    contact_info?: boolean;
    created_at?: boolean;
    countries?: boolean | Prisma.countriesDefaultArgs<ExtArgs>;
    leagues?: boolean | Prisma.clubs$leaguesArgs<ExtArgs>;
}, ExtArgs["result"]["clubs"]>;
export type clubsSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    league_id?: boolean;
    country_id?: boolean;
    contact_info?: boolean;
    created_at?: boolean;
    countries?: boolean | Prisma.countriesDefaultArgs<ExtArgs>;
    leagues?: boolean | Prisma.clubs$leaguesArgs<ExtArgs>;
}, ExtArgs["result"]["clubs"]>;
export type clubsSelectScalar = {
    id?: boolean;
    name?: boolean;
    league_id?: boolean;
    country_id?: boolean;
    contact_info?: boolean;
    created_at?: boolean;
};
export type clubsOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "league_id" | "country_id" | "contact_info" | "created_at", ExtArgs["result"]["clubs"]>;
export type clubsInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    club_admin_profiles?: boolean | Prisma.clubs$club_admin_profilesArgs<ExtArgs>;
    club_affiliations?: boolean | Prisma.clubs$club_affiliationsArgs<ExtArgs>;
    countries?: boolean | Prisma.countriesDefaultArgs<ExtArgs>;
    leagues?: boolean | Prisma.clubs$leaguesArgs<ExtArgs>;
    _count?: boolean | Prisma.ClubsCountOutputTypeDefaultArgs<ExtArgs>;
};
export type clubsIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    countries?: boolean | Prisma.countriesDefaultArgs<ExtArgs>;
    leagues?: boolean | Prisma.clubs$leaguesArgs<ExtArgs>;
};
export type clubsIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    countries?: boolean | Prisma.countriesDefaultArgs<ExtArgs>;
    leagues?: boolean | Prisma.clubs$leaguesArgs<ExtArgs>;
};
export type $clubsPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "clubs";
    objects: {
        club_admin_profiles: Prisma.$club_admin_profilesPayload<ExtArgs>[];
        club_affiliations: Prisma.$club_affiliationsPayload<ExtArgs>[];
        countries: Prisma.$countriesPayload<ExtArgs>;
        leagues: Prisma.$leaguesPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        league_id: string | null;
        country_id: number;
        contact_info: string | null;
        created_at: Date;
    }, ExtArgs["result"]["clubs"]>;
    composites: {};
};
export type clubsGetPayload<S extends boolean | null | undefined | clubsDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$clubsPayload, S>;
export type clubsCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<clubsFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: ClubsCountAggregateInputType | true;
};
export interface clubsDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['clubs'];
        meta: {
            name: 'clubs';
        };
    };
    findUnique<T extends clubsFindUniqueArgs>(args: Prisma.SelectSubset<T, clubsFindUniqueArgs<ExtArgs>>): Prisma.Prisma__clubsClient<runtime.Types.Result.GetResult<Prisma.$clubsPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends clubsFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, clubsFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__clubsClient<runtime.Types.Result.GetResult<Prisma.$clubsPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends clubsFindFirstArgs>(args?: Prisma.SelectSubset<T, clubsFindFirstArgs<ExtArgs>>): Prisma.Prisma__clubsClient<runtime.Types.Result.GetResult<Prisma.$clubsPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends clubsFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, clubsFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__clubsClient<runtime.Types.Result.GetResult<Prisma.$clubsPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends clubsFindManyArgs>(args?: Prisma.SelectSubset<T, clubsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$clubsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends clubsCreateArgs>(args: Prisma.SelectSubset<T, clubsCreateArgs<ExtArgs>>): Prisma.Prisma__clubsClient<runtime.Types.Result.GetResult<Prisma.$clubsPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends clubsCreateManyArgs>(args?: Prisma.SelectSubset<T, clubsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends clubsCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, clubsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$clubsPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends clubsDeleteArgs>(args: Prisma.SelectSubset<T, clubsDeleteArgs<ExtArgs>>): Prisma.Prisma__clubsClient<runtime.Types.Result.GetResult<Prisma.$clubsPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends clubsUpdateArgs>(args: Prisma.SelectSubset<T, clubsUpdateArgs<ExtArgs>>): Prisma.Prisma__clubsClient<runtime.Types.Result.GetResult<Prisma.$clubsPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends clubsDeleteManyArgs>(args?: Prisma.SelectSubset<T, clubsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends clubsUpdateManyArgs>(args: Prisma.SelectSubset<T, clubsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends clubsUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, clubsUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$clubsPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends clubsUpsertArgs>(args: Prisma.SelectSubset<T, clubsUpsertArgs<ExtArgs>>): Prisma.Prisma__clubsClient<runtime.Types.Result.GetResult<Prisma.$clubsPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends clubsCountArgs>(args?: Prisma.Subset<T, clubsCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], ClubsCountAggregateOutputType> : number>;
    aggregate<T extends ClubsAggregateArgs>(args: Prisma.Subset<T, ClubsAggregateArgs>): Prisma.PrismaPromise<GetClubsAggregateType<T>>;
    groupBy<T extends clubsGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: clubsGroupByArgs['orderBy'];
    } : {
        orderBy?: clubsGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, clubsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetClubsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: clubsFieldRefs;
}
export interface Prisma__clubsClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    club_admin_profiles<T extends Prisma.clubs$club_admin_profilesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.clubs$club_admin_profilesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$club_admin_profilesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    club_affiliations<T extends Prisma.clubs$club_affiliationsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.clubs$club_affiliationsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$club_affiliationsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    countries<T extends Prisma.countriesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.countriesDefaultArgs<ExtArgs>>): Prisma.Prisma__countriesClient<runtime.Types.Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    leagues<T extends Prisma.clubs$leaguesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.clubs$leaguesArgs<ExtArgs>>): Prisma.Prisma__leaguesClient<runtime.Types.Result.GetResult<Prisma.$leaguesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface clubsFieldRefs {
    readonly id: Prisma.FieldRef<"clubs", 'String'>;
    readonly name: Prisma.FieldRef<"clubs", 'String'>;
    readonly league_id: Prisma.FieldRef<"clubs", 'String'>;
    readonly country_id: Prisma.FieldRef<"clubs", 'Int'>;
    readonly contact_info: Prisma.FieldRef<"clubs", 'String'>;
    readonly created_at: Prisma.FieldRef<"clubs", 'DateTime'>;
}
export type clubsFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.clubsSelect<ExtArgs> | null;
    omit?: Prisma.clubsOmit<ExtArgs> | null;
    include?: Prisma.clubsInclude<ExtArgs> | null;
    where: Prisma.clubsWhereUniqueInput;
};
export type clubsFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.clubsSelect<ExtArgs> | null;
    omit?: Prisma.clubsOmit<ExtArgs> | null;
    include?: Prisma.clubsInclude<ExtArgs> | null;
    where: Prisma.clubsWhereUniqueInput;
};
export type clubsFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.clubsSelect<ExtArgs> | null;
    omit?: Prisma.clubsOmit<ExtArgs> | null;
    include?: Prisma.clubsInclude<ExtArgs> | null;
    where?: Prisma.clubsWhereInput;
    orderBy?: Prisma.clubsOrderByWithRelationInput | Prisma.clubsOrderByWithRelationInput[];
    cursor?: Prisma.clubsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ClubsScalarFieldEnum | Prisma.ClubsScalarFieldEnum[];
};
export type clubsFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.clubsSelect<ExtArgs> | null;
    omit?: Prisma.clubsOmit<ExtArgs> | null;
    include?: Prisma.clubsInclude<ExtArgs> | null;
    where?: Prisma.clubsWhereInput;
    orderBy?: Prisma.clubsOrderByWithRelationInput | Prisma.clubsOrderByWithRelationInput[];
    cursor?: Prisma.clubsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ClubsScalarFieldEnum | Prisma.ClubsScalarFieldEnum[];
};
export type clubsFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.clubsSelect<ExtArgs> | null;
    omit?: Prisma.clubsOmit<ExtArgs> | null;
    include?: Prisma.clubsInclude<ExtArgs> | null;
    where?: Prisma.clubsWhereInput;
    orderBy?: Prisma.clubsOrderByWithRelationInput | Prisma.clubsOrderByWithRelationInput[];
    cursor?: Prisma.clubsWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.ClubsScalarFieldEnum | Prisma.ClubsScalarFieldEnum[];
};
export type clubsCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.clubsSelect<ExtArgs> | null;
    omit?: Prisma.clubsOmit<ExtArgs> | null;
    include?: Prisma.clubsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.clubsCreateInput, Prisma.clubsUncheckedCreateInput>;
};
export type clubsCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.clubsCreateManyInput | Prisma.clubsCreateManyInput[];
    skipDuplicates?: boolean;
};
export type clubsCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.clubsSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.clubsOmit<ExtArgs> | null;
    data: Prisma.clubsCreateManyInput | Prisma.clubsCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.clubsIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type clubsUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.clubsSelect<ExtArgs> | null;
    omit?: Prisma.clubsOmit<ExtArgs> | null;
    include?: Prisma.clubsInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.clubsUpdateInput, Prisma.clubsUncheckedUpdateInput>;
    where: Prisma.clubsWhereUniqueInput;
};
export type clubsUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.clubsUpdateManyMutationInput, Prisma.clubsUncheckedUpdateManyInput>;
    where?: Prisma.clubsWhereInput;
    limit?: number;
};
export type clubsUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.clubsSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.clubsOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.clubsUpdateManyMutationInput, Prisma.clubsUncheckedUpdateManyInput>;
    where?: Prisma.clubsWhereInput;
    limit?: number;
    include?: Prisma.clubsIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type clubsUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.clubsSelect<ExtArgs> | null;
    omit?: Prisma.clubsOmit<ExtArgs> | null;
    include?: Prisma.clubsInclude<ExtArgs> | null;
    where: Prisma.clubsWhereUniqueInput;
    create: Prisma.XOR<Prisma.clubsCreateInput, Prisma.clubsUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.clubsUpdateInput, Prisma.clubsUncheckedUpdateInput>;
};
export type clubsDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.clubsSelect<ExtArgs> | null;
    omit?: Prisma.clubsOmit<ExtArgs> | null;
    include?: Prisma.clubsInclude<ExtArgs> | null;
    where: Prisma.clubsWhereUniqueInput;
};
export type clubsDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.clubsWhereInput;
    limit?: number;
};
export type clubs$club_admin_profilesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type clubs$club_affiliationsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type clubs$leaguesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.leaguesSelect<ExtArgs> | null;
    omit?: Prisma.leaguesOmit<ExtArgs> | null;
    include?: Prisma.leaguesInclude<ExtArgs> | null;
    where?: Prisma.leaguesWhereInput;
};
export type clubsDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.clubsSelect<ExtArgs> | null;
    omit?: Prisma.clubsOmit<ExtArgs> | null;
    include?: Prisma.clubsInclude<ExtArgs> | null;
};
