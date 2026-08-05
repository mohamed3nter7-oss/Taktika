import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type leaguesModel = runtime.Types.Result.DefaultSelection<Prisma.$leaguesPayload>;
export type AggregateLeagues = {
    _count: LeaguesCountAggregateOutputType | null;
    _avg: LeaguesAvgAggregateOutputType | null;
    _sum: LeaguesSumAggregateOutputType | null;
    _min: LeaguesMinAggregateOutputType | null;
    _max: LeaguesMaxAggregateOutputType | null;
};
export type LeaguesAvgAggregateOutputType = {
    country_id: number | null;
    level: number | null;
};
export type LeaguesSumAggregateOutputType = {
    country_id: number | null;
    level: number | null;
};
export type LeaguesMinAggregateOutputType = {
    id: string | null;
    name: string | null;
    country_id: number | null;
    level: number | null;
};
export type LeaguesMaxAggregateOutputType = {
    id: string | null;
    name: string | null;
    country_id: number | null;
    level: number | null;
};
export type LeaguesCountAggregateOutputType = {
    id: number;
    name: number;
    country_id: number;
    level: number;
    _all: number;
};
export type LeaguesAvgAggregateInputType = {
    country_id?: true;
    level?: true;
};
export type LeaguesSumAggregateInputType = {
    country_id?: true;
    level?: true;
};
export type LeaguesMinAggregateInputType = {
    id?: true;
    name?: true;
    country_id?: true;
    level?: true;
};
export type LeaguesMaxAggregateInputType = {
    id?: true;
    name?: true;
    country_id?: true;
    level?: true;
};
export type LeaguesCountAggregateInputType = {
    id?: true;
    name?: true;
    country_id?: true;
    level?: true;
    _all?: true;
};
export type LeaguesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.leaguesWhereInput;
    orderBy?: Prisma.leaguesOrderByWithRelationInput | Prisma.leaguesOrderByWithRelationInput[];
    cursor?: Prisma.leaguesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | LeaguesCountAggregateInputType;
    _avg?: LeaguesAvgAggregateInputType;
    _sum?: LeaguesSumAggregateInputType;
    _min?: LeaguesMinAggregateInputType;
    _max?: LeaguesMaxAggregateInputType;
};
export type GetLeaguesAggregateType<T extends LeaguesAggregateArgs> = {
    [P in keyof T & keyof AggregateLeagues]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateLeagues[P]> : Prisma.GetScalarType<T[P], AggregateLeagues[P]>;
};
export type leaguesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.leaguesWhereInput;
    orderBy?: Prisma.leaguesOrderByWithAggregationInput | Prisma.leaguesOrderByWithAggregationInput[];
    by: Prisma.LeaguesScalarFieldEnum[] | Prisma.LeaguesScalarFieldEnum;
    having?: Prisma.leaguesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: LeaguesCountAggregateInputType | true;
    _avg?: LeaguesAvgAggregateInputType;
    _sum?: LeaguesSumAggregateInputType;
    _min?: LeaguesMinAggregateInputType;
    _max?: LeaguesMaxAggregateInputType;
};
export type LeaguesGroupByOutputType = {
    id: string;
    name: string;
    country_id: number;
    level: number;
    _count: LeaguesCountAggregateOutputType | null;
    _avg: LeaguesAvgAggregateOutputType | null;
    _sum: LeaguesSumAggregateOutputType | null;
    _min: LeaguesMinAggregateOutputType | null;
    _max: LeaguesMaxAggregateOutputType | null;
};
export type GetLeaguesGroupByPayload<T extends leaguesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<LeaguesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof LeaguesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], LeaguesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], LeaguesGroupByOutputType[P]>;
}>>;
export type leaguesWhereInput = {
    AND?: Prisma.leaguesWhereInput | Prisma.leaguesWhereInput[];
    OR?: Prisma.leaguesWhereInput[];
    NOT?: Prisma.leaguesWhereInput | Prisma.leaguesWhereInput[];
    id?: Prisma.UuidFilter<"leagues"> | string;
    name?: Prisma.StringFilter<"leagues"> | string;
    country_id?: Prisma.IntFilter<"leagues"> | number;
    level?: Prisma.IntFilter<"leagues"> | number;
    clubs?: Prisma.ClubsListRelationFilter;
    countries?: Prisma.XOR<Prisma.CountriesScalarRelationFilter, Prisma.countriesWhereInput>;
};
export type leaguesOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    country_id?: Prisma.SortOrder;
    level?: Prisma.SortOrder;
    clubs?: Prisma.clubsOrderByRelationAggregateInput;
    countries?: Prisma.countriesOrderByWithRelationInput;
};
export type leaguesWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    name_country_id?: Prisma.leaguesNameCountry_idCompoundUniqueInput;
    AND?: Prisma.leaguesWhereInput | Prisma.leaguesWhereInput[];
    OR?: Prisma.leaguesWhereInput[];
    NOT?: Prisma.leaguesWhereInput | Prisma.leaguesWhereInput[];
    name?: Prisma.StringFilter<"leagues"> | string;
    country_id?: Prisma.IntFilter<"leagues"> | number;
    level?: Prisma.IntFilter<"leagues"> | number;
    clubs?: Prisma.ClubsListRelationFilter;
    countries?: Prisma.XOR<Prisma.CountriesScalarRelationFilter, Prisma.countriesWhereInput>;
}, "id" | "name_country_id">;
export type leaguesOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    country_id?: Prisma.SortOrder;
    level?: Prisma.SortOrder;
    _count?: Prisma.leaguesCountOrderByAggregateInput;
    _avg?: Prisma.leaguesAvgOrderByAggregateInput;
    _max?: Prisma.leaguesMaxOrderByAggregateInput;
    _min?: Prisma.leaguesMinOrderByAggregateInput;
    _sum?: Prisma.leaguesSumOrderByAggregateInput;
};
export type leaguesScalarWhereWithAggregatesInput = {
    AND?: Prisma.leaguesScalarWhereWithAggregatesInput | Prisma.leaguesScalarWhereWithAggregatesInput[];
    OR?: Prisma.leaguesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.leaguesScalarWhereWithAggregatesInput | Prisma.leaguesScalarWhereWithAggregatesInput[];
    id?: Prisma.UuidWithAggregatesFilter<"leagues"> | string;
    name?: Prisma.StringWithAggregatesFilter<"leagues"> | string;
    country_id?: Prisma.IntWithAggregatesFilter<"leagues"> | number;
    level?: Prisma.IntWithAggregatesFilter<"leagues"> | number;
};
export type leaguesCreateInput = {
    id?: string;
    name: string;
    level: number;
    clubs?: Prisma.clubsCreateNestedManyWithoutLeaguesInput;
    countries: Prisma.countriesCreateNestedOneWithoutLeaguesInput;
};
export type leaguesUncheckedCreateInput = {
    id?: string;
    name: string;
    country_id: number;
    level: number;
    clubs?: Prisma.clubsUncheckedCreateNestedManyWithoutLeaguesInput;
};
export type leaguesUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    level?: Prisma.IntFieldUpdateOperationsInput | number;
    clubs?: Prisma.clubsUpdateManyWithoutLeaguesNestedInput;
    countries?: Prisma.countriesUpdateOneRequiredWithoutLeaguesNestedInput;
};
export type leaguesUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    country_id?: Prisma.IntFieldUpdateOperationsInput | number;
    level?: Prisma.IntFieldUpdateOperationsInput | number;
    clubs?: Prisma.clubsUncheckedUpdateManyWithoutLeaguesNestedInput;
};
export type leaguesCreateManyInput = {
    id?: string;
    name: string;
    country_id: number;
    level: number;
};
export type leaguesUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    level?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type leaguesUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    country_id?: Prisma.IntFieldUpdateOperationsInput | number;
    level?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type LeaguesNullableScalarRelationFilter = {
    is?: Prisma.leaguesWhereInput | null;
    isNot?: Prisma.leaguesWhereInput | null;
};
export type LeaguesListRelationFilter = {
    every?: Prisma.leaguesWhereInput;
    some?: Prisma.leaguesWhereInput;
    none?: Prisma.leaguesWhereInput;
};
export type leaguesOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type leaguesNameCountry_idCompoundUniqueInput = {
    name: string;
    country_id: number;
};
export type leaguesCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    country_id?: Prisma.SortOrder;
    level?: Prisma.SortOrder;
};
export type leaguesAvgOrderByAggregateInput = {
    country_id?: Prisma.SortOrder;
    level?: Prisma.SortOrder;
};
export type leaguesMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    country_id?: Prisma.SortOrder;
    level?: Prisma.SortOrder;
};
export type leaguesMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    country_id?: Prisma.SortOrder;
    level?: Prisma.SortOrder;
};
export type leaguesSumOrderByAggregateInput = {
    country_id?: Prisma.SortOrder;
    level?: Prisma.SortOrder;
};
export type leaguesCreateNestedOneWithoutClubsInput = {
    create?: Prisma.XOR<Prisma.leaguesCreateWithoutClubsInput, Prisma.leaguesUncheckedCreateWithoutClubsInput>;
    connectOrCreate?: Prisma.leaguesCreateOrConnectWithoutClubsInput;
    connect?: Prisma.leaguesWhereUniqueInput;
};
export type leaguesUpdateOneWithoutClubsNestedInput = {
    create?: Prisma.XOR<Prisma.leaguesCreateWithoutClubsInput, Prisma.leaguesUncheckedCreateWithoutClubsInput>;
    connectOrCreate?: Prisma.leaguesCreateOrConnectWithoutClubsInput;
    upsert?: Prisma.leaguesUpsertWithoutClubsInput;
    disconnect?: Prisma.leaguesWhereInput | boolean;
    delete?: Prisma.leaguesWhereInput | boolean;
    connect?: Prisma.leaguesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.leaguesUpdateToOneWithWhereWithoutClubsInput, Prisma.leaguesUpdateWithoutClubsInput>, Prisma.leaguesUncheckedUpdateWithoutClubsInput>;
};
export type leaguesCreateNestedManyWithoutCountriesInput = {
    create?: Prisma.XOR<Prisma.leaguesCreateWithoutCountriesInput, Prisma.leaguesUncheckedCreateWithoutCountriesInput> | Prisma.leaguesCreateWithoutCountriesInput[] | Prisma.leaguesUncheckedCreateWithoutCountriesInput[];
    connectOrCreate?: Prisma.leaguesCreateOrConnectWithoutCountriesInput | Prisma.leaguesCreateOrConnectWithoutCountriesInput[];
    createMany?: Prisma.leaguesCreateManyCountriesInputEnvelope;
    connect?: Prisma.leaguesWhereUniqueInput | Prisma.leaguesWhereUniqueInput[];
};
export type leaguesUncheckedCreateNestedManyWithoutCountriesInput = {
    create?: Prisma.XOR<Prisma.leaguesCreateWithoutCountriesInput, Prisma.leaguesUncheckedCreateWithoutCountriesInput> | Prisma.leaguesCreateWithoutCountriesInput[] | Prisma.leaguesUncheckedCreateWithoutCountriesInput[];
    connectOrCreate?: Prisma.leaguesCreateOrConnectWithoutCountriesInput | Prisma.leaguesCreateOrConnectWithoutCountriesInput[];
    createMany?: Prisma.leaguesCreateManyCountriesInputEnvelope;
    connect?: Prisma.leaguesWhereUniqueInput | Prisma.leaguesWhereUniqueInput[];
};
export type leaguesUpdateManyWithoutCountriesNestedInput = {
    create?: Prisma.XOR<Prisma.leaguesCreateWithoutCountriesInput, Prisma.leaguesUncheckedCreateWithoutCountriesInput> | Prisma.leaguesCreateWithoutCountriesInput[] | Prisma.leaguesUncheckedCreateWithoutCountriesInput[];
    connectOrCreate?: Prisma.leaguesCreateOrConnectWithoutCountriesInput | Prisma.leaguesCreateOrConnectWithoutCountriesInput[];
    upsert?: Prisma.leaguesUpsertWithWhereUniqueWithoutCountriesInput | Prisma.leaguesUpsertWithWhereUniqueWithoutCountriesInput[];
    createMany?: Prisma.leaguesCreateManyCountriesInputEnvelope;
    set?: Prisma.leaguesWhereUniqueInput | Prisma.leaguesWhereUniqueInput[];
    disconnect?: Prisma.leaguesWhereUniqueInput | Prisma.leaguesWhereUniqueInput[];
    delete?: Prisma.leaguesWhereUniqueInput | Prisma.leaguesWhereUniqueInput[];
    connect?: Prisma.leaguesWhereUniqueInput | Prisma.leaguesWhereUniqueInput[];
    update?: Prisma.leaguesUpdateWithWhereUniqueWithoutCountriesInput | Prisma.leaguesUpdateWithWhereUniqueWithoutCountriesInput[];
    updateMany?: Prisma.leaguesUpdateManyWithWhereWithoutCountriesInput | Prisma.leaguesUpdateManyWithWhereWithoutCountriesInput[];
    deleteMany?: Prisma.leaguesScalarWhereInput | Prisma.leaguesScalarWhereInput[];
};
export type leaguesUncheckedUpdateManyWithoutCountriesNestedInput = {
    create?: Prisma.XOR<Prisma.leaguesCreateWithoutCountriesInput, Prisma.leaguesUncheckedCreateWithoutCountriesInput> | Prisma.leaguesCreateWithoutCountriesInput[] | Prisma.leaguesUncheckedCreateWithoutCountriesInput[];
    connectOrCreate?: Prisma.leaguesCreateOrConnectWithoutCountriesInput | Prisma.leaguesCreateOrConnectWithoutCountriesInput[];
    upsert?: Prisma.leaguesUpsertWithWhereUniqueWithoutCountriesInput | Prisma.leaguesUpsertWithWhereUniqueWithoutCountriesInput[];
    createMany?: Prisma.leaguesCreateManyCountriesInputEnvelope;
    set?: Prisma.leaguesWhereUniqueInput | Prisma.leaguesWhereUniqueInput[];
    disconnect?: Prisma.leaguesWhereUniqueInput | Prisma.leaguesWhereUniqueInput[];
    delete?: Prisma.leaguesWhereUniqueInput | Prisma.leaguesWhereUniqueInput[];
    connect?: Prisma.leaguesWhereUniqueInput | Prisma.leaguesWhereUniqueInput[];
    update?: Prisma.leaguesUpdateWithWhereUniqueWithoutCountriesInput | Prisma.leaguesUpdateWithWhereUniqueWithoutCountriesInput[];
    updateMany?: Prisma.leaguesUpdateManyWithWhereWithoutCountriesInput | Prisma.leaguesUpdateManyWithWhereWithoutCountriesInput[];
    deleteMany?: Prisma.leaguesScalarWhereInput | Prisma.leaguesScalarWhereInput[];
};
export type leaguesCreateWithoutClubsInput = {
    id?: string;
    name: string;
    level: number;
    countries: Prisma.countriesCreateNestedOneWithoutLeaguesInput;
};
export type leaguesUncheckedCreateWithoutClubsInput = {
    id?: string;
    name: string;
    country_id: number;
    level: number;
};
export type leaguesCreateOrConnectWithoutClubsInput = {
    where: Prisma.leaguesWhereUniqueInput;
    create: Prisma.XOR<Prisma.leaguesCreateWithoutClubsInput, Prisma.leaguesUncheckedCreateWithoutClubsInput>;
};
export type leaguesUpsertWithoutClubsInput = {
    update: Prisma.XOR<Prisma.leaguesUpdateWithoutClubsInput, Prisma.leaguesUncheckedUpdateWithoutClubsInput>;
    create: Prisma.XOR<Prisma.leaguesCreateWithoutClubsInput, Prisma.leaguesUncheckedCreateWithoutClubsInput>;
    where?: Prisma.leaguesWhereInput;
};
export type leaguesUpdateToOneWithWhereWithoutClubsInput = {
    where?: Prisma.leaguesWhereInput;
    data: Prisma.XOR<Prisma.leaguesUpdateWithoutClubsInput, Prisma.leaguesUncheckedUpdateWithoutClubsInput>;
};
export type leaguesUpdateWithoutClubsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    level?: Prisma.IntFieldUpdateOperationsInput | number;
    countries?: Prisma.countriesUpdateOneRequiredWithoutLeaguesNestedInput;
};
export type leaguesUncheckedUpdateWithoutClubsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    country_id?: Prisma.IntFieldUpdateOperationsInput | number;
    level?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type leaguesCreateWithoutCountriesInput = {
    id?: string;
    name: string;
    level: number;
    clubs?: Prisma.clubsCreateNestedManyWithoutLeaguesInput;
};
export type leaguesUncheckedCreateWithoutCountriesInput = {
    id?: string;
    name: string;
    level: number;
    clubs?: Prisma.clubsUncheckedCreateNestedManyWithoutLeaguesInput;
};
export type leaguesCreateOrConnectWithoutCountriesInput = {
    where: Prisma.leaguesWhereUniqueInput;
    create: Prisma.XOR<Prisma.leaguesCreateWithoutCountriesInput, Prisma.leaguesUncheckedCreateWithoutCountriesInput>;
};
export type leaguesCreateManyCountriesInputEnvelope = {
    data: Prisma.leaguesCreateManyCountriesInput | Prisma.leaguesCreateManyCountriesInput[];
    skipDuplicates?: boolean;
};
export type leaguesUpsertWithWhereUniqueWithoutCountriesInput = {
    where: Prisma.leaguesWhereUniqueInput;
    update: Prisma.XOR<Prisma.leaguesUpdateWithoutCountriesInput, Prisma.leaguesUncheckedUpdateWithoutCountriesInput>;
    create: Prisma.XOR<Prisma.leaguesCreateWithoutCountriesInput, Prisma.leaguesUncheckedCreateWithoutCountriesInput>;
};
export type leaguesUpdateWithWhereUniqueWithoutCountriesInput = {
    where: Prisma.leaguesWhereUniqueInput;
    data: Prisma.XOR<Prisma.leaguesUpdateWithoutCountriesInput, Prisma.leaguesUncheckedUpdateWithoutCountriesInput>;
};
export type leaguesUpdateManyWithWhereWithoutCountriesInput = {
    where: Prisma.leaguesScalarWhereInput;
    data: Prisma.XOR<Prisma.leaguesUpdateManyMutationInput, Prisma.leaguesUncheckedUpdateManyWithoutCountriesInput>;
};
export type leaguesScalarWhereInput = {
    AND?: Prisma.leaguesScalarWhereInput | Prisma.leaguesScalarWhereInput[];
    OR?: Prisma.leaguesScalarWhereInput[];
    NOT?: Prisma.leaguesScalarWhereInput | Prisma.leaguesScalarWhereInput[];
    id?: Prisma.UuidFilter<"leagues"> | string;
    name?: Prisma.StringFilter<"leagues"> | string;
    country_id?: Prisma.IntFilter<"leagues"> | number;
    level?: Prisma.IntFilter<"leagues"> | number;
};
export type leaguesCreateManyCountriesInput = {
    id?: string;
    name: string;
    level: number;
};
export type leaguesUpdateWithoutCountriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    level?: Prisma.IntFieldUpdateOperationsInput | number;
    clubs?: Prisma.clubsUpdateManyWithoutLeaguesNestedInput;
};
export type leaguesUncheckedUpdateWithoutCountriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    level?: Prisma.IntFieldUpdateOperationsInput | number;
    clubs?: Prisma.clubsUncheckedUpdateManyWithoutLeaguesNestedInput;
};
export type leaguesUncheckedUpdateManyWithoutCountriesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    level?: Prisma.IntFieldUpdateOperationsInput | number;
};
export type LeaguesCountOutputType = {
    clubs: number;
};
export type LeaguesCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    clubs?: boolean | LeaguesCountOutputTypeCountClubsArgs;
};
export type LeaguesCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.LeaguesCountOutputTypeSelect<ExtArgs> | null;
};
export type LeaguesCountOutputTypeCountClubsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.clubsWhereInput;
};
export type leaguesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    country_id?: boolean;
    level?: boolean;
    clubs?: boolean | Prisma.leagues$clubsArgs<ExtArgs>;
    countries?: boolean | Prisma.countriesDefaultArgs<ExtArgs>;
    _count?: boolean | Prisma.LeaguesCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["leagues"]>;
export type leaguesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    country_id?: boolean;
    level?: boolean;
    countries?: boolean | Prisma.countriesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["leagues"]>;
export type leaguesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    name?: boolean;
    country_id?: boolean;
    level?: boolean;
    countries?: boolean | Prisma.countriesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["leagues"]>;
export type leaguesSelectScalar = {
    id?: boolean;
    name?: boolean;
    country_id?: boolean;
    level?: boolean;
};
export type leaguesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "name" | "country_id" | "level", ExtArgs["result"]["leagues"]>;
export type leaguesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    clubs?: boolean | Prisma.leagues$clubsArgs<ExtArgs>;
    countries?: boolean | Prisma.countriesDefaultArgs<ExtArgs>;
    _count?: boolean | Prisma.LeaguesCountOutputTypeDefaultArgs<ExtArgs>;
};
export type leaguesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    countries?: boolean | Prisma.countriesDefaultArgs<ExtArgs>;
};
export type leaguesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    countries?: boolean | Prisma.countriesDefaultArgs<ExtArgs>;
};
export type $leaguesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "leagues";
    objects: {
        clubs: Prisma.$clubsPayload<ExtArgs>[];
        countries: Prisma.$countriesPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        name: string;
        country_id: number;
        level: number;
    }, ExtArgs["result"]["leagues"]>;
    composites: {};
};
export type leaguesGetPayload<S extends boolean | null | undefined | leaguesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$leaguesPayload, S>;
export type leaguesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<leaguesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: LeaguesCountAggregateInputType | true;
};
export interface leaguesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['leagues'];
        meta: {
            name: 'leagues';
        };
    };
    findUnique<T extends leaguesFindUniqueArgs>(args: Prisma.SelectSubset<T, leaguesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__leaguesClient<runtime.Types.Result.GetResult<Prisma.$leaguesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends leaguesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, leaguesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__leaguesClient<runtime.Types.Result.GetResult<Prisma.$leaguesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends leaguesFindFirstArgs>(args?: Prisma.SelectSubset<T, leaguesFindFirstArgs<ExtArgs>>): Prisma.Prisma__leaguesClient<runtime.Types.Result.GetResult<Prisma.$leaguesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends leaguesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, leaguesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__leaguesClient<runtime.Types.Result.GetResult<Prisma.$leaguesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends leaguesFindManyArgs>(args?: Prisma.SelectSubset<T, leaguesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$leaguesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends leaguesCreateArgs>(args: Prisma.SelectSubset<T, leaguesCreateArgs<ExtArgs>>): Prisma.Prisma__leaguesClient<runtime.Types.Result.GetResult<Prisma.$leaguesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends leaguesCreateManyArgs>(args?: Prisma.SelectSubset<T, leaguesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends leaguesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, leaguesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$leaguesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends leaguesDeleteArgs>(args: Prisma.SelectSubset<T, leaguesDeleteArgs<ExtArgs>>): Prisma.Prisma__leaguesClient<runtime.Types.Result.GetResult<Prisma.$leaguesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends leaguesUpdateArgs>(args: Prisma.SelectSubset<T, leaguesUpdateArgs<ExtArgs>>): Prisma.Prisma__leaguesClient<runtime.Types.Result.GetResult<Prisma.$leaguesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends leaguesDeleteManyArgs>(args?: Prisma.SelectSubset<T, leaguesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends leaguesUpdateManyArgs>(args: Prisma.SelectSubset<T, leaguesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends leaguesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, leaguesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$leaguesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends leaguesUpsertArgs>(args: Prisma.SelectSubset<T, leaguesUpsertArgs<ExtArgs>>): Prisma.Prisma__leaguesClient<runtime.Types.Result.GetResult<Prisma.$leaguesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends leaguesCountArgs>(args?: Prisma.Subset<T, leaguesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], LeaguesCountAggregateOutputType> : number>;
    aggregate<T extends LeaguesAggregateArgs>(args: Prisma.Subset<T, LeaguesAggregateArgs>): Prisma.PrismaPromise<GetLeaguesAggregateType<T>>;
    groupBy<T extends leaguesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: leaguesGroupByArgs['orderBy'];
    } : {
        orderBy?: leaguesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, leaguesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLeaguesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: leaguesFieldRefs;
}
export interface Prisma__leaguesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    clubs<T extends Prisma.leagues$clubsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.leagues$clubsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$clubsPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    countries<T extends Prisma.countriesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.countriesDefaultArgs<ExtArgs>>): Prisma.Prisma__countriesClient<runtime.Types.Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface leaguesFieldRefs {
    readonly id: Prisma.FieldRef<"leagues", 'String'>;
    readonly name: Prisma.FieldRef<"leagues", 'String'>;
    readonly country_id: Prisma.FieldRef<"leagues", 'Int'>;
    readonly level: Prisma.FieldRef<"leagues", 'Int'>;
}
export type leaguesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.leaguesSelect<ExtArgs> | null;
    omit?: Prisma.leaguesOmit<ExtArgs> | null;
    include?: Prisma.leaguesInclude<ExtArgs> | null;
    where: Prisma.leaguesWhereUniqueInput;
};
export type leaguesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.leaguesSelect<ExtArgs> | null;
    omit?: Prisma.leaguesOmit<ExtArgs> | null;
    include?: Prisma.leaguesInclude<ExtArgs> | null;
    where: Prisma.leaguesWhereUniqueInput;
};
export type leaguesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.leaguesSelect<ExtArgs> | null;
    omit?: Prisma.leaguesOmit<ExtArgs> | null;
    include?: Prisma.leaguesInclude<ExtArgs> | null;
    where?: Prisma.leaguesWhereInput;
    orderBy?: Prisma.leaguesOrderByWithRelationInput | Prisma.leaguesOrderByWithRelationInput[];
    cursor?: Prisma.leaguesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LeaguesScalarFieldEnum | Prisma.LeaguesScalarFieldEnum[];
};
export type leaguesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.leaguesSelect<ExtArgs> | null;
    omit?: Prisma.leaguesOmit<ExtArgs> | null;
    include?: Prisma.leaguesInclude<ExtArgs> | null;
    where?: Prisma.leaguesWhereInput;
    orderBy?: Prisma.leaguesOrderByWithRelationInput | Prisma.leaguesOrderByWithRelationInput[];
    cursor?: Prisma.leaguesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LeaguesScalarFieldEnum | Prisma.LeaguesScalarFieldEnum[];
};
export type leaguesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.leaguesSelect<ExtArgs> | null;
    omit?: Prisma.leaguesOmit<ExtArgs> | null;
    include?: Prisma.leaguesInclude<ExtArgs> | null;
    where?: Prisma.leaguesWhereInput;
    orderBy?: Prisma.leaguesOrderByWithRelationInput | Prisma.leaguesOrderByWithRelationInput[];
    cursor?: Prisma.leaguesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.LeaguesScalarFieldEnum | Prisma.LeaguesScalarFieldEnum[];
};
export type leaguesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.leaguesSelect<ExtArgs> | null;
    omit?: Prisma.leaguesOmit<ExtArgs> | null;
    include?: Prisma.leaguesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.leaguesCreateInput, Prisma.leaguesUncheckedCreateInput>;
};
export type leaguesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.leaguesCreateManyInput | Prisma.leaguesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type leaguesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.leaguesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.leaguesOmit<ExtArgs> | null;
    data: Prisma.leaguesCreateManyInput | Prisma.leaguesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.leaguesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type leaguesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.leaguesSelect<ExtArgs> | null;
    omit?: Prisma.leaguesOmit<ExtArgs> | null;
    include?: Prisma.leaguesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.leaguesUpdateInput, Prisma.leaguesUncheckedUpdateInput>;
    where: Prisma.leaguesWhereUniqueInput;
};
export type leaguesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.leaguesUpdateManyMutationInput, Prisma.leaguesUncheckedUpdateManyInput>;
    where?: Prisma.leaguesWhereInput;
    limit?: number;
};
export type leaguesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.leaguesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.leaguesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.leaguesUpdateManyMutationInput, Prisma.leaguesUncheckedUpdateManyInput>;
    where?: Prisma.leaguesWhereInput;
    limit?: number;
    include?: Prisma.leaguesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type leaguesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.leaguesSelect<ExtArgs> | null;
    omit?: Prisma.leaguesOmit<ExtArgs> | null;
    include?: Prisma.leaguesInclude<ExtArgs> | null;
    where: Prisma.leaguesWhereUniqueInput;
    create: Prisma.XOR<Prisma.leaguesCreateInput, Prisma.leaguesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.leaguesUpdateInput, Prisma.leaguesUncheckedUpdateInput>;
};
export type leaguesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.leaguesSelect<ExtArgs> | null;
    omit?: Prisma.leaguesOmit<ExtArgs> | null;
    include?: Prisma.leaguesInclude<ExtArgs> | null;
    where: Prisma.leaguesWhereUniqueInput;
};
export type leaguesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.leaguesWhereInput;
    limit?: number;
};
export type leagues$clubsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type leaguesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.leaguesSelect<ExtArgs> | null;
    omit?: Prisma.leaguesOmit<ExtArgs> | null;
    include?: Prisma.leaguesInclude<ExtArgs> | null;
};
