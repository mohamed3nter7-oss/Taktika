import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type citiesModel = runtime.Types.Result.DefaultSelection<Prisma.$citiesPayload>;
export type AggregateCities = {
    _count: CitiesCountAggregateOutputType | null;
    _avg: CitiesAvgAggregateOutputType | null;
    _sum: CitiesSumAggregateOutputType | null;
    _min: CitiesMinAggregateOutputType | null;
    _max: CitiesMaxAggregateOutputType | null;
};
export type CitiesAvgAggregateOutputType = {
    id: number | null;
    country_id: number | null;
};
export type CitiesSumAggregateOutputType = {
    id: number | null;
    country_id: number | null;
};
export type CitiesMinAggregateOutputType = {
    id: number | null;
    country_id: number | null;
    name: string | null;
};
export type CitiesMaxAggregateOutputType = {
    id: number | null;
    country_id: number | null;
    name: string | null;
};
export type CitiesCountAggregateOutputType = {
    id: number;
    country_id: number;
    name: number;
    _all: number;
};
export type CitiesAvgAggregateInputType = {
    id?: true;
    country_id?: true;
};
export type CitiesSumAggregateInputType = {
    id?: true;
    country_id?: true;
};
export type CitiesMinAggregateInputType = {
    id?: true;
    country_id?: true;
    name?: true;
};
export type CitiesMaxAggregateInputType = {
    id?: true;
    country_id?: true;
    name?: true;
};
export type CitiesCountAggregateInputType = {
    id?: true;
    country_id?: true;
    name?: true;
    _all?: true;
};
export type CitiesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.citiesWhereInput;
    orderBy?: Prisma.citiesOrderByWithRelationInput | Prisma.citiesOrderByWithRelationInput[];
    cursor?: Prisma.citiesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CitiesCountAggregateInputType;
    _avg?: CitiesAvgAggregateInputType;
    _sum?: CitiesSumAggregateInputType;
    _min?: CitiesMinAggregateInputType;
    _max?: CitiesMaxAggregateInputType;
};
export type GetCitiesAggregateType<T extends CitiesAggregateArgs> = {
    [P in keyof T & keyof AggregateCities]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCities[P]> : Prisma.GetScalarType<T[P], AggregateCities[P]>;
};
export type citiesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.citiesWhereInput;
    orderBy?: Prisma.citiesOrderByWithAggregationInput | Prisma.citiesOrderByWithAggregationInput[];
    by: Prisma.CitiesScalarFieldEnum[] | Prisma.CitiesScalarFieldEnum;
    having?: Prisma.citiesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CitiesCountAggregateInputType | true;
    _avg?: CitiesAvgAggregateInputType;
    _sum?: CitiesSumAggregateInputType;
    _min?: CitiesMinAggregateInputType;
    _max?: CitiesMaxAggregateInputType;
};
export type CitiesGroupByOutputType = {
    id: number;
    country_id: number;
    name: string;
    _count: CitiesCountAggregateOutputType | null;
    _avg: CitiesAvgAggregateOutputType | null;
    _sum: CitiesSumAggregateOutputType | null;
    _min: CitiesMinAggregateOutputType | null;
    _max: CitiesMaxAggregateOutputType | null;
};
export type GetCitiesGroupByPayload<T extends citiesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CitiesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CitiesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CitiesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CitiesGroupByOutputType[P]>;
}>>;
export type citiesWhereInput = {
    AND?: Prisma.citiesWhereInput | Prisma.citiesWhereInput[];
    OR?: Prisma.citiesWhereInput[];
    NOT?: Prisma.citiesWhereInput | Prisma.citiesWhereInput[];
    id?: Prisma.IntFilter<"cities"> | number;
    country_id?: Prisma.IntFilter<"cities"> | number;
    name?: Prisma.StringFilter<"cities"> | string;
    countries?: Prisma.XOR<Prisma.CountriesScalarRelationFilter, Prisma.countriesWhereInput>;
    users?: Prisma.UsersListRelationFilter;
};
export type citiesOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    country_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    countries?: Prisma.countriesOrderByWithRelationInput;
    users?: Prisma.usersOrderByRelationAggregateInput;
};
export type citiesWhereUniqueInput = Prisma.AtLeast<{
    id?: number;
    country_id_name?: Prisma.citiesCountry_idNameCompoundUniqueInput;
    AND?: Prisma.citiesWhereInput | Prisma.citiesWhereInput[];
    OR?: Prisma.citiesWhereInput[];
    NOT?: Prisma.citiesWhereInput | Prisma.citiesWhereInput[];
    country_id?: Prisma.IntFilter<"cities"> | number;
    name?: Prisma.StringFilter<"cities"> | string;
    countries?: Prisma.XOR<Prisma.CountriesScalarRelationFilter, Prisma.countriesWhereInput>;
    users?: Prisma.UsersListRelationFilter;
}, "id" | "country_id_name">;
export type citiesOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    country_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    _count?: Prisma.citiesCountOrderByAggregateInput;
    _avg?: Prisma.citiesAvgOrderByAggregateInput;
    _max?: Prisma.citiesMaxOrderByAggregateInput;
    _min?: Prisma.citiesMinOrderByAggregateInput;
    _sum?: Prisma.citiesSumOrderByAggregateInput;
};
export type citiesScalarWhereWithAggregatesInput = {
    AND?: Prisma.citiesScalarWhereWithAggregatesInput | Prisma.citiesScalarWhereWithAggregatesInput[];
    OR?: Prisma.citiesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.citiesScalarWhereWithAggregatesInput | Prisma.citiesScalarWhereWithAggregatesInput[];
    id?: Prisma.IntWithAggregatesFilter<"cities"> | number;
    country_id?: Prisma.IntWithAggregatesFilter<"cities"> | number;
    name?: Prisma.StringWithAggregatesFilter<"cities"> | string;
};
export type citiesCreateInput = {
    name: string;
    countries: Prisma.countriesCreateNestedOneWithoutCitiesInput;
    users?: Prisma.usersCreateNestedManyWithoutCitiesInput;
};
export type citiesUncheckedCreateInput = {
    id?: number;
    country_id: number;
    name: string;
    users?: Prisma.usersUncheckedCreateNestedManyWithoutCitiesInput;
};
export type citiesUpdateInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    countries?: Prisma.countriesUpdateOneRequiredWithoutCitiesNestedInput;
    users?: Prisma.usersUpdateManyWithoutCitiesNestedInput;
};
export type citiesUncheckedUpdateInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    country_id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.usersUncheckedUpdateManyWithoutCitiesNestedInput;
};
export type citiesCreateManyInput = {
    id?: number;
    country_id: number;
    name: string;
};
export type citiesUpdateManyMutationInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type citiesUncheckedUpdateManyInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    country_id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type citiesCountry_idNameCompoundUniqueInput = {
    country_id: number;
    name: string;
};
export type citiesCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    country_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type citiesAvgOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    country_id?: Prisma.SortOrder;
};
export type citiesMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    country_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type citiesMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    country_id?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
};
export type citiesSumOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    country_id?: Prisma.SortOrder;
};
export type CitiesListRelationFilter = {
    every?: Prisma.citiesWhereInput;
    some?: Prisma.citiesWhereInput;
    none?: Prisma.citiesWhereInput;
};
export type citiesOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CitiesNullableScalarRelationFilter = {
    is?: Prisma.citiesWhereInput | null;
    isNot?: Prisma.citiesWhereInput | null;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type citiesCreateNestedManyWithoutCountriesInput = {
    create?: Prisma.XOR<Prisma.citiesCreateWithoutCountriesInput, Prisma.citiesUncheckedCreateWithoutCountriesInput> | Prisma.citiesCreateWithoutCountriesInput[] | Prisma.citiesUncheckedCreateWithoutCountriesInput[];
    connectOrCreate?: Prisma.citiesCreateOrConnectWithoutCountriesInput | Prisma.citiesCreateOrConnectWithoutCountriesInput[];
    createMany?: Prisma.citiesCreateManyCountriesInputEnvelope;
    connect?: Prisma.citiesWhereUniqueInput | Prisma.citiesWhereUniqueInput[];
};
export type citiesUncheckedCreateNestedManyWithoutCountriesInput = {
    create?: Prisma.XOR<Prisma.citiesCreateWithoutCountriesInput, Prisma.citiesUncheckedCreateWithoutCountriesInput> | Prisma.citiesCreateWithoutCountriesInput[] | Prisma.citiesUncheckedCreateWithoutCountriesInput[];
    connectOrCreate?: Prisma.citiesCreateOrConnectWithoutCountriesInput | Prisma.citiesCreateOrConnectWithoutCountriesInput[];
    createMany?: Prisma.citiesCreateManyCountriesInputEnvelope;
    connect?: Prisma.citiesWhereUniqueInput | Prisma.citiesWhereUniqueInput[];
};
export type citiesUpdateManyWithoutCountriesNestedInput = {
    create?: Prisma.XOR<Prisma.citiesCreateWithoutCountriesInput, Prisma.citiesUncheckedCreateWithoutCountriesInput> | Prisma.citiesCreateWithoutCountriesInput[] | Prisma.citiesUncheckedCreateWithoutCountriesInput[];
    connectOrCreate?: Prisma.citiesCreateOrConnectWithoutCountriesInput | Prisma.citiesCreateOrConnectWithoutCountriesInput[];
    upsert?: Prisma.citiesUpsertWithWhereUniqueWithoutCountriesInput | Prisma.citiesUpsertWithWhereUniqueWithoutCountriesInput[];
    createMany?: Prisma.citiesCreateManyCountriesInputEnvelope;
    set?: Prisma.citiesWhereUniqueInput | Prisma.citiesWhereUniqueInput[];
    disconnect?: Prisma.citiesWhereUniqueInput | Prisma.citiesWhereUniqueInput[];
    delete?: Prisma.citiesWhereUniqueInput | Prisma.citiesWhereUniqueInput[];
    connect?: Prisma.citiesWhereUniqueInput | Prisma.citiesWhereUniqueInput[];
    update?: Prisma.citiesUpdateWithWhereUniqueWithoutCountriesInput | Prisma.citiesUpdateWithWhereUniqueWithoutCountriesInput[];
    updateMany?: Prisma.citiesUpdateManyWithWhereWithoutCountriesInput | Prisma.citiesUpdateManyWithWhereWithoutCountriesInput[];
    deleteMany?: Prisma.citiesScalarWhereInput | Prisma.citiesScalarWhereInput[];
};
export type citiesUncheckedUpdateManyWithoutCountriesNestedInput = {
    create?: Prisma.XOR<Prisma.citiesCreateWithoutCountriesInput, Prisma.citiesUncheckedCreateWithoutCountriesInput> | Prisma.citiesCreateWithoutCountriesInput[] | Prisma.citiesUncheckedCreateWithoutCountriesInput[];
    connectOrCreate?: Prisma.citiesCreateOrConnectWithoutCountriesInput | Prisma.citiesCreateOrConnectWithoutCountriesInput[];
    upsert?: Prisma.citiesUpsertWithWhereUniqueWithoutCountriesInput | Prisma.citiesUpsertWithWhereUniqueWithoutCountriesInput[];
    createMany?: Prisma.citiesCreateManyCountriesInputEnvelope;
    set?: Prisma.citiesWhereUniqueInput | Prisma.citiesWhereUniqueInput[];
    disconnect?: Prisma.citiesWhereUniqueInput | Prisma.citiesWhereUniqueInput[];
    delete?: Prisma.citiesWhereUniqueInput | Prisma.citiesWhereUniqueInput[];
    connect?: Prisma.citiesWhereUniqueInput | Prisma.citiesWhereUniqueInput[];
    update?: Prisma.citiesUpdateWithWhereUniqueWithoutCountriesInput | Prisma.citiesUpdateWithWhereUniqueWithoutCountriesInput[];
    updateMany?: Prisma.citiesUpdateManyWithWhereWithoutCountriesInput | Prisma.citiesUpdateManyWithWhereWithoutCountriesInput[];
    deleteMany?: Prisma.citiesScalarWhereInput | Prisma.citiesScalarWhereInput[];
};
export type citiesCreateNestedOneWithoutUsersInput = {
    create?: Prisma.XOR<Prisma.citiesCreateWithoutUsersInput, Prisma.citiesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.citiesCreateOrConnectWithoutUsersInput;
    connect?: Prisma.citiesWhereUniqueInput;
};
export type citiesUpdateOneWithoutUsersNestedInput = {
    create?: Prisma.XOR<Prisma.citiesCreateWithoutUsersInput, Prisma.citiesUncheckedCreateWithoutUsersInput>;
    connectOrCreate?: Prisma.citiesCreateOrConnectWithoutUsersInput;
    upsert?: Prisma.citiesUpsertWithoutUsersInput;
    disconnect?: Prisma.citiesWhereInput | boolean;
    delete?: Prisma.citiesWhereInput | boolean;
    connect?: Prisma.citiesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.citiesUpdateToOneWithWhereWithoutUsersInput, Prisma.citiesUpdateWithoutUsersInput>, Prisma.citiesUncheckedUpdateWithoutUsersInput>;
};
export type citiesCreateWithoutCountriesInput = {
    name: string;
    users?: Prisma.usersCreateNestedManyWithoutCitiesInput;
};
export type citiesUncheckedCreateWithoutCountriesInput = {
    id?: number;
    name: string;
    users?: Prisma.usersUncheckedCreateNestedManyWithoutCitiesInput;
};
export type citiesCreateOrConnectWithoutCountriesInput = {
    where: Prisma.citiesWhereUniqueInput;
    create: Prisma.XOR<Prisma.citiesCreateWithoutCountriesInput, Prisma.citiesUncheckedCreateWithoutCountriesInput>;
};
export type citiesCreateManyCountriesInputEnvelope = {
    data: Prisma.citiesCreateManyCountriesInput | Prisma.citiesCreateManyCountriesInput[];
    skipDuplicates?: boolean;
};
export type citiesUpsertWithWhereUniqueWithoutCountriesInput = {
    where: Prisma.citiesWhereUniqueInput;
    update: Prisma.XOR<Prisma.citiesUpdateWithoutCountriesInput, Prisma.citiesUncheckedUpdateWithoutCountriesInput>;
    create: Prisma.XOR<Prisma.citiesCreateWithoutCountriesInput, Prisma.citiesUncheckedCreateWithoutCountriesInput>;
};
export type citiesUpdateWithWhereUniqueWithoutCountriesInput = {
    where: Prisma.citiesWhereUniqueInput;
    data: Prisma.XOR<Prisma.citiesUpdateWithoutCountriesInput, Prisma.citiesUncheckedUpdateWithoutCountriesInput>;
};
export type citiesUpdateManyWithWhereWithoutCountriesInput = {
    where: Prisma.citiesScalarWhereInput;
    data: Prisma.XOR<Prisma.citiesUpdateManyMutationInput, Prisma.citiesUncheckedUpdateManyWithoutCountriesInput>;
};
export type citiesScalarWhereInput = {
    AND?: Prisma.citiesScalarWhereInput | Prisma.citiesScalarWhereInput[];
    OR?: Prisma.citiesScalarWhereInput[];
    NOT?: Prisma.citiesScalarWhereInput | Prisma.citiesScalarWhereInput[];
    id?: Prisma.IntFilter<"cities"> | number;
    country_id?: Prisma.IntFilter<"cities"> | number;
    name?: Prisma.StringFilter<"cities"> | string;
};
export type citiesCreateWithoutUsersInput = {
    name: string;
    countries: Prisma.countriesCreateNestedOneWithoutCitiesInput;
};
export type citiesUncheckedCreateWithoutUsersInput = {
    id?: number;
    country_id: number;
    name: string;
};
export type citiesCreateOrConnectWithoutUsersInput = {
    where: Prisma.citiesWhereUniqueInput;
    create: Prisma.XOR<Prisma.citiesCreateWithoutUsersInput, Prisma.citiesUncheckedCreateWithoutUsersInput>;
};
export type citiesUpsertWithoutUsersInput = {
    update: Prisma.XOR<Prisma.citiesUpdateWithoutUsersInput, Prisma.citiesUncheckedUpdateWithoutUsersInput>;
    create: Prisma.XOR<Prisma.citiesCreateWithoutUsersInput, Prisma.citiesUncheckedCreateWithoutUsersInput>;
    where?: Prisma.citiesWhereInput;
};
export type citiesUpdateToOneWithWhereWithoutUsersInput = {
    where?: Prisma.citiesWhereInput;
    data: Prisma.XOR<Prisma.citiesUpdateWithoutUsersInput, Prisma.citiesUncheckedUpdateWithoutUsersInput>;
};
export type citiesUpdateWithoutUsersInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    countries?: Prisma.countriesUpdateOneRequiredWithoutCitiesNestedInput;
};
export type citiesUncheckedUpdateWithoutUsersInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    country_id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type citiesCreateManyCountriesInput = {
    id?: number;
    name: string;
};
export type citiesUpdateWithoutCountriesInput = {
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.usersUpdateManyWithoutCitiesNestedInput;
};
export type citiesUncheckedUpdateWithoutCountriesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    users?: Prisma.usersUncheckedUpdateManyWithoutCitiesNestedInput;
};
export type citiesUncheckedUpdateManyWithoutCountriesInput = {
    id?: Prisma.IntFieldUpdateOperationsInput | number;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type CitiesCountOutputType = {
    users: number;
};
export type CitiesCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    users?: boolean | CitiesCountOutputTypeCountUsersArgs;
};
export type CitiesCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CitiesCountOutputTypeSelect<ExtArgs> | null;
};
export type CitiesCountOutputTypeCountUsersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.usersWhereInput;
};
export type citiesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    country_id?: boolean;
    name?: boolean;
    countries?: boolean | Prisma.countriesDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.cities$usersArgs<ExtArgs>;
    _count?: boolean | Prisma.CitiesCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["cities"]>;
export type citiesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    country_id?: boolean;
    name?: boolean;
    countries?: boolean | Prisma.countriesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["cities"]>;
export type citiesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    country_id?: boolean;
    name?: boolean;
    countries?: boolean | Prisma.countriesDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["cities"]>;
export type citiesSelectScalar = {
    id?: boolean;
    country_id?: boolean;
    name?: boolean;
};
export type citiesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "country_id" | "name", ExtArgs["result"]["cities"]>;
export type citiesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    countries?: boolean | Prisma.countriesDefaultArgs<ExtArgs>;
    users?: boolean | Prisma.cities$usersArgs<ExtArgs>;
    _count?: boolean | Prisma.CitiesCountOutputTypeDefaultArgs<ExtArgs>;
};
export type citiesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    countries?: boolean | Prisma.countriesDefaultArgs<ExtArgs>;
};
export type citiesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    countries?: boolean | Prisma.countriesDefaultArgs<ExtArgs>;
};
export type $citiesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "cities";
    objects: {
        countries: Prisma.$countriesPayload<ExtArgs>;
        users: Prisma.$usersPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: number;
        country_id: number;
        name: string;
    }, ExtArgs["result"]["cities"]>;
    composites: {};
};
export type citiesGetPayload<S extends boolean | null | undefined | citiesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$citiesPayload, S>;
export type citiesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<citiesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CitiesCountAggregateInputType | true;
};
export interface citiesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['cities'];
        meta: {
            name: 'cities';
        };
    };
    findUnique<T extends citiesFindUniqueArgs>(args: Prisma.SelectSubset<T, citiesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__citiesClient<runtime.Types.Result.GetResult<Prisma.$citiesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends citiesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, citiesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__citiesClient<runtime.Types.Result.GetResult<Prisma.$citiesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends citiesFindFirstArgs>(args?: Prisma.SelectSubset<T, citiesFindFirstArgs<ExtArgs>>): Prisma.Prisma__citiesClient<runtime.Types.Result.GetResult<Prisma.$citiesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends citiesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, citiesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__citiesClient<runtime.Types.Result.GetResult<Prisma.$citiesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends citiesFindManyArgs>(args?: Prisma.SelectSubset<T, citiesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$citiesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends citiesCreateArgs>(args: Prisma.SelectSubset<T, citiesCreateArgs<ExtArgs>>): Prisma.Prisma__citiesClient<runtime.Types.Result.GetResult<Prisma.$citiesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends citiesCreateManyArgs>(args?: Prisma.SelectSubset<T, citiesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends citiesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, citiesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$citiesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends citiesDeleteArgs>(args: Prisma.SelectSubset<T, citiesDeleteArgs<ExtArgs>>): Prisma.Prisma__citiesClient<runtime.Types.Result.GetResult<Prisma.$citiesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends citiesUpdateArgs>(args: Prisma.SelectSubset<T, citiesUpdateArgs<ExtArgs>>): Prisma.Prisma__citiesClient<runtime.Types.Result.GetResult<Prisma.$citiesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends citiesDeleteManyArgs>(args?: Prisma.SelectSubset<T, citiesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends citiesUpdateManyArgs>(args: Prisma.SelectSubset<T, citiesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends citiesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, citiesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$citiesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends citiesUpsertArgs>(args: Prisma.SelectSubset<T, citiesUpsertArgs<ExtArgs>>): Prisma.Prisma__citiesClient<runtime.Types.Result.GetResult<Prisma.$citiesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends citiesCountArgs>(args?: Prisma.Subset<T, citiesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CitiesCountAggregateOutputType> : number>;
    aggregate<T extends CitiesAggregateArgs>(args: Prisma.Subset<T, CitiesAggregateArgs>): Prisma.PrismaPromise<GetCitiesAggregateType<T>>;
    groupBy<T extends citiesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: citiesGroupByArgs['orderBy'];
    } : {
        orderBy?: citiesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, citiesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCitiesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: citiesFieldRefs;
}
export interface Prisma__citiesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    countries<T extends Prisma.countriesDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.countriesDefaultArgs<ExtArgs>>): Prisma.Prisma__countriesClient<runtime.Types.Result.GetResult<Prisma.$countriesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    users<T extends Prisma.cities$usersArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.cities$usersArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$usersPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface citiesFieldRefs {
    readonly id: Prisma.FieldRef<"cities", 'Int'>;
    readonly country_id: Prisma.FieldRef<"cities", 'Int'>;
    readonly name: Prisma.FieldRef<"cities", 'String'>;
}
export type citiesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.citiesSelect<ExtArgs> | null;
    omit?: Prisma.citiesOmit<ExtArgs> | null;
    include?: Prisma.citiesInclude<ExtArgs> | null;
    where: Prisma.citiesWhereUniqueInput;
};
export type citiesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.citiesSelect<ExtArgs> | null;
    omit?: Prisma.citiesOmit<ExtArgs> | null;
    include?: Prisma.citiesInclude<ExtArgs> | null;
    where: Prisma.citiesWhereUniqueInput;
};
export type citiesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.citiesSelect<ExtArgs> | null;
    omit?: Prisma.citiesOmit<ExtArgs> | null;
    include?: Prisma.citiesInclude<ExtArgs> | null;
    where?: Prisma.citiesWhereInput;
    orderBy?: Prisma.citiesOrderByWithRelationInput | Prisma.citiesOrderByWithRelationInput[];
    cursor?: Prisma.citiesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CitiesScalarFieldEnum | Prisma.CitiesScalarFieldEnum[];
};
export type citiesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.citiesSelect<ExtArgs> | null;
    omit?: Prisma.citiesOmit<ExtArgs> | null;
    include?: Prisma.citiesInclude<ExtArgs> | null;
    where?: Prisma.citiesWhereInput;
    orderBy?: Prisma.citiesOrderByWithRelationInput | Prisma.citiesOrderByWithRelationInput[];
    cursor?: Prisma.citiesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CitiesScalarFieldEnum | Prisma.CitiesScalarFieldEnum[];
};
export type citiesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.citiesSelect<ExtArgs> | null;
    omit?: Prisma.citiesOmit<ExtArgs> | null;
    include?: Prisma.citiesInclude<ExtArgs> | null;
    where?: Prisma.citiesWhereInput;
    orderBy?: Prisma.citiesOrderByWithRelationInput | Prisma.citiesOrderByWithRelationInput[];
    cursor?: Prisma.citiesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CitiesScalarFieldEnum | Prisma.CitiesScalarFieldEnum[];
};
export type citiesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.citiesSelect<ExtArgs> | null;
    omit?: Prisma.citiesOmit<ExtArgs> | null;
    include?: Prisma.citiesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.citiesCreateInput, Prisma.citiesUncheckedCreateInput>;
};
export type citiesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.citiesCreateManyInput | Prisma.citiesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type citiesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.citiesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.citiesOmit<ExtArgs> | null;
    data: Prisma.citiesCreateManyInput | Prisma.citiesCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.citiesIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type citiesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.citiesSelect<ExtArgs> | null;
    omit?: Prisma.citiesOmit<ExtArgs> | null;
    include?: Prisma.citiesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.citiesUpdateInput, Prisma.citiesUncheckedUpdateInput>;
    where: Prisma.citiesWhereUniqueInput;
};
export type citiesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.citiesUpdateManyMutationInput, Prisma.citiesUncheckedUpdateManyInput>;
    where?: Prisma.citiesWhereInput;
    limit?: number;
};
export type citiesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.citiesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.citiesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.citiesUpdateManyMutationInput, Prisma.citiesUncheckedUpdateManyInput>;
    where?: Prisma.citiesWhereInput;
    limit?: number;
    include?: Prisma.citiesIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type citiesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.citiesSelect<ExtArgs> | null;
    omit?: Prisma.citiesOmit<ExtArgs> | null;
    include?: Prisma.citiesInclude<ExtArgs> | null;
    where: Prisma.citiesWhereUniqueInput;
    create: Prisma.XOR<Prisma.citiesCreateInput, Prisma.citiesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.citiesUpdateInput, Prisma.citiesUncheckedUpdateInput>;
};
export type citiesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.citiesSelect<ExtArgs> | null;
    omit?: Prisma.citiesOmit<ExtArgs> | null;
    include?: Prisma.citiesInclude<ExtArgs> | null;
    where: Prisma.citiesWhereUniqueInput;
};
export type citiesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.citiesWhereInput;
    limit?: number;
};
export type cities$usersArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.usersSelect<ExtArgs> | null;
    omit?: Prisma.usersOmit<ExtArgs> | null;
    include?: Prisma.usersInclude<ExtArgs> | null;
    where?: Prisma.usersWhereInput;
    orderBy?: Prisma.usersOrderByWithRelationInput | Prisma.usersOrderByWithRelationInput[];
    cursor?: Prisma.usersWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.UsersScalarFieldEnum | Prisma.UsersScalarFieldEnum[];
};
export type citiesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.citiesSelect<ExtArgs> | null;
    omit?: Prisma.citiesOmit<ExtArgs> | null;
    include?: Prisma.citiesInclude<ExtArgs> | null;
};
